-- Karibu: initial platform schema (hotels, clinics, hospitals on one shared database)
-- Migration SQL runs as project_admin inside its own transaction.

CREATE EXTENSION IF NOT EXISTS postgis WITH SCHEMA public;

-- ---------------------------------------------------------------------------
-- Identity and access
-- ---------------------------------------------------------------------------

CREATE TABLE public.roles (
  code TEXT PRIMARY KEY CHECK (code ~ '^[a-z_]+$'),
  label TEXT NOT NULL,
  description TEXT
);

CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_code TEXT UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  avatar_url TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'deleted')),
  phone_verified_at TIMESTAMPTZ,
  email_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.customer_profiles (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('female', 'male', 'other', 'undisclosed')),
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  preferred_currency CHAR(3) NOT NULL DEFAULT 'KES',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  registration_number TEXT UNIQUE,
  country TEXT NOT NULL DEFAULT 'Kenya',
  county TEXT,
  physical_address TEXT,
  owner_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_code TEXT UNIQUE,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  owner_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('hotel', 'clinic', 'hospital')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending_verification', 'verified', 'rejected', 'suspended', 'inactive')),
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'under_review', 'verified', 'rejected', 'suspended')),
  phone TEXT,
  email TEXT,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_code TEXT UNIQUE,
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  county TEXT,
  country TEXT NOT NULL DEFAULT 'Kenya',
  latitude DOUBLE PRECISION NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude DOUBLE PRECISION NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  location GEOGRAPHY(POINT, 4326),
  is_emergency BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.provider_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  role_code TEXT NOT NULL CHECK (role_code IN ('owner', 'manager', 'receptionist', 'clinic_admin', 'doctor', 'staff')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  invited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (provider_id, user_id)
);

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role_code TEXT NOT NULL REFERENCES public.roles(code) ON DELETE RESTRICT,
  provider_id UUID REFERENCES public.providers(id) ON DELETE CASCADE,
  granted_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE NULLS NOT DISTINCT (user_id, role_code, provider_id)
);

CREATE TABLE public.provider_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL,
  document_number TEXT,
  file_name TEXT NOT NULL,
  storage_key TEXT NOT NULL,
  url TEXT NOT NULL,
  issued_at DATE,
  expires_at DATE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
  uploaded_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  review_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.opening_hours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  opens_at TIME,
  closes_at TIME,
  is_closed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (branch_id, day_of_week)
);

CREATE TABLE public.room_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id UUID NOT NULL REFERENCES public.providers(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  max_guests INTEGER NOT NULL DEFAULT 1 CHECK (max_guests > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (provider_id, name)
);

CREATE TABLE public.hotel_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  room_type_id UUID REFERENCES public.room_types(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  guest_limit INTEGER NOT NULL DEFAULT 1 CHECK (guest_limit > 0),
  amenities JSONB NOT NULL DEFAULT '{}'::JSONB,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.room_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES public.hotel_rooms(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (room_id, date)
);

CREATE TABLE public.room_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES public.hotel_rooms(id) ON DELETE CASCADE,
  currency CHAR(3) NOT NULL DEFAULT 'KES',
  amount_cents BIGINT NOT NULL CHECK (amount_cents >= 0),
  effective_from DATE NOT NULL DEFAULT CURRENT_DATE,
  effective_to DATE,
  rate_plan TEXT NOT NULL DEFAULT 'standard',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (effective_to IS NULL OR effective_to >= effective_from)
);

CREATE TABLE public.departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (branch_id, name)
);

CREATE TABLE public.doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  specialty TEXT,
  registration_number TEXT,
  bio TEXT,
  consultation_fee_cents BIGINT CHECK (consultation_fee_cents >= 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'suspended', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.doctor_credentials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id UUID NOT NULL REFERENCES public.doctors(id) ON DELETE CASCADE,
  credential_type TEXT NOT NULL,
  registration_number TEXT,
  file_name TEXT NOT NULL,
  storage_key TEXT NOT NULL,
  url TEXT NOT NULL,
  issued_at DATE,
  expires_at DATE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
  reviewed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  review_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  verification_code TEXT UNIQUE,
  subject_type TEXT NOT NULL CHECK (subject_type IN ('organization', 'provider', 'branch', 'doctor')),
  subject_id UUID NOT NULL,
  provider_id UUID REFERENCES public.providers(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL,
  document_reference TEXT,
  submitted_at DATE NOT NULL DEFAULT CURRENT_DATE,
  reviewed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  reason TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'verified', 'rejected', 'suspended')),
  licence_expires_at DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 30 CHECK (duration_minutes > 0),
  price_cents BIGINT NOT NULL DEFAULT 0 CHECK (price_cents >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'KES',
  requires_payment BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.appointment_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id UUID NOT NULL REFERENCES public.doctors(id) ON DELETE CASCADE,
  service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 1 CHECK (capacity > 0),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'blocked', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (ends_at > starts_at)
);

-- ---------------------------------------------------------------------------
-- Bookings and payments
-- ---------------------------------------------------------------------------

CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference TEXT UNIQUE,
  customer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE RESTRICT,
  booking_type TEXT NOT NULL CHECK (booking_type IN ('hotel', 'clinic', 'hospital')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'expired')),
  total_amount_cents BIGINT NOT NULL DEFAULT 0 CHECK (total_amount_cents >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'KES',
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.booking_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('room', 'service', 'doctor', 'fee')),
  reference_id UUID,
  description TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  unit_price_cents BIGINT NOT NULL DEFAULT 0 CHECK (unit_price_cents >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE RESTRICT,
  payment_provider TEXT NOT NULL DEFAULT 'mpesa' CHECK (payment_provider IN ('mpesa', 'cash', 'bank', 'insurance')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'success', 'failed', 'refunded', 'unmatched')),
  amount_cents BIGINT NOT NULL CHECK (amount_cents >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'KES',
  payer_phone TEXT,
  checkout_request_id TEXT UNIQUE,
  merchant_request_id TEXT,
  mpesa_receipt TEXT UNIQUE,
  failure_reason TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.payment_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id UUID NOT NULL REFERENCES public.payments(id) ON DELETE RESTRICT,
  transaction_reference TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL CHECK (event_type IN ('stk_push', 'callback', 'retry', 'refund', 'reconciliation')),
  direction TEXT NOT NULL CHECK (direction IN ('inbound', 'outbound')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'success', 'failed', 'reversed')),
  amount_cents BIGINT NOT NULL CHECK (amount_cents >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'KES',
  result_code TEXT,
  result_description TEXT,
  callback_payload JSONB NOT NULL DEFAULT '{}'::JSONB,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.booking_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  changed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.hotel_booking_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL UNIQUE REFERENCES public.bookings(id) ON DELETE CASCADE,
  room_id UUID NOT NULL REFERENCES public.hotel_rooms(id) ON DELETE RESTRICT,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guest_count INTEGER NOT NULL DEFAULT 1 CHECK (guest_count > 0),
  released_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (check_out > check_in)
);

CREATE TABLE public.clinic_booking_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL UNIQUE REFERENCES public.bookings(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES public.doctors(id) ON DELETE RESTRICT,
  service_id UUID NOT NULL REFERENCES public.services(id) ON DELETE RESTRICT,
  appointment_slot_id UUID NOT NULL REFERENCES public.appointment_slots(id) ON DELETE RESTRICT,
  appointment_date DATE NOT NULL,
  released_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Platform services
-- ---------------------------------------------------------------------------

CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL UNIQUE REFERENCES public.bookings(id) ON DELETE CASCADE,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  moderated_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  moderated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
  channel TEXT NOT NULL CHECK (channel IN ('sms', 'whatsapp', 'push', 'email')),
  notification_type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  scheduled_for TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sent_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, branch_id)
);

CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  reason TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  priority TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  assigned_to UUID REFERENCES public.users(id) ON DELETE SET NULL,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

CREATE INDEX idx_users_phone ON public.users(phone) WHERE phone IS NOT NULL;
CREATE INDEX idx_organizations_owner ON public.organizations(owner_user_id);
CREATE INDEX idx_providers_organization ON public.providers(organization_id);
CREATE INDEX idx_providers_owner ON public.providers(owner_user_id);
CREATE INDEX idx_providers_category_status ON public.providers(category, status);
CREATE INDEX idx_branches_provider ON public.branches(provider_id);
CREATE INDEX idx_branches_organization ON public.branches(organization_id);
CREATE INDEX idx_branches_location_gist ON public.branches USING GIST (location);
CREATE INDEX idx_branches_category_geo ON public.branches (city, county) WHERE is_emergency;
CREATE INDEX idx_provider_members_user ON public.provider_members(user_id, status);
CREATE INDEX idx_provider_members_provider ON public.provider_members(provider_id, status);
CREATE INDEX idx_user_roles_user ON public.user_roles(user_id);
CREATE INDEX idx_provider_documents_provider ON public.provider_documents(provider_id, status);
CREATE INDEX idx_verifications_subject ON public.verifications(subject_type, subject_id);
CREATE INDEX idx_verifications_provider_status ON public.verifications(provider_id, status);
CREATE INDEX idx_verifications_reviewer ON public.verifications(reviewed_by);
CREATE INDEX idx_opening_hours_branch_day ON public.opening_hours(branch_id, day_of_week);
CREATE INDEX idx_room_types_provider ON public.room_types(provider_id);
CREATE INDEX idx_hotel_rooms_branch ON public.hotel_rooms(branch_id, status);
CREATE INDEX idx_hotel_rooms_type ON public.hotel_rooms(room_type_id);
CREATE INDEX idx_room_availability_room_date ON public.room_availability(room_id, date);
CREATE INDEX idx_room_prices_room_dates ON public.room_prices(room_id, effective_from, effective_to);
CREATE INDEX idx_departments_branch ON public.departments(branch_id);
CREATE INDEX idx_doctors_branch ON public.doctors(branch_id, status);
CREATE INDEX idx_doctors_department ON public.doctors(department_id);
CREATE INDEX idx_doctors_user ON public.doctors(user_id);
CREATE INDEX idx_doctor_credentials_doctor ON public.doctor_credentials(doctor_id, status);
CREATE INDEX idx_services_branch ON public.services(branch_id, status);
CREATE INDEX idx_services_department ON public.services(department_id);
CREATE INDEX idx_appointment_slots_doctor_time ON public.appointment_slots(doctor_id, starts_at);
CREATE INDEX idx_appointment_slots_service ON public.appointment_slots(service_id);
CREATE INDEX idx_bookings_customer ON public.bookings(customer_id, created_at DESC);
CREATE INDEX idx_bookings_branch ON public.bookings(branch_id, created_at DESC);
CREATE INDEX idx_bookings_status ON public.bookings(status, expires_at);
CREATE INDEX idx_booking_items_booking ON public.booking_items(booking_id);
CREATE INDEX idx_payments_booking ON public.payments(booking_id);
CREATE INDEX idx_payments_status ON public.payments(status, created_at DESC);
CREATE INDEX idx_payment_transactions_payment ON public.payment_transactions(payment_id);
CREATE INDEX idx_booking_status_history_booking ON public.booking_status_history(booking_id, created_at DESC);
CREATE INDEX idx_hotel_booking_details_room_dates ON public.hotel_booking_details(room_id, check_in, check_out);
CREATE INDEX idx_clinic_booking_details_slot ON public.clinic_booking_details(appointment_slot_id);
CREATE INDEX idx_clinic_booking_details_doctor ON public.clinic_booking_details(doctor_id, appointment_date);
CREATE INDEX idx_reviews_branch_status ON public.reviews(branch_id, status);
CREATE INDEX idx_notifications_user ON public.notifications(user_id, created_at DESC);
CREATE INDEX idx_favorites_user ON public.favorites(user_id);
CREATE INDEX idx_audit_logs_actor ON public.audit_logs(actor_id, created_at DESC);
CREATE INDEX idx_audit_logs_entity ON public.audit_logs(entity_type, entity_id);
CREATE INDEX idx_support_tickets_user ON public.support_tickets(user_id);
CREATE INDEX idx_support_tickets_assigned ON public.support_tickets(assigned_to, status);

-- ---------------------------------------------------------------------------
-- Recursion-safe access-control helpers
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.has_platform_role(p_role_code TEXT)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles ur
    WHERE ur.user_id = (SELECT auth.uid())
      AND ur.provider_id IS NULL
      AND (ur.role_code = p_role_code OR (p_role_code = 'admin' AND ur.role_code = 'super_admin'))
  );
$$;

CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT public.has_platform_role('admin');
$$;

CREATE OR REPLACE FUNCTION public.is_provider_member(p_provider_id UUID, p_role_codes TEXT[] DEFAULT NULL::TEXT[])
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT public.is_platform_admin() OR EXISTS (
    SELECT 1 FROM public.provider_members pm
    WHERE pm.provider_id = p_provider_id
      AND pm.user_id = (SELECT auth.uid())
      AND pm.status = 'active'
      AND (p_role_codes IS NULL OR pm.role_code = ANY(p_role_codes))
  );
$$;

CREATE OR REPLACE FUNCTION public.is_branch_staff(p_branch_id UUID, p_role_codes TEXT[] DEFAULT NULL::TEXT[])
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT public.is_platform_admin() OR EXISTS (
    SELECT 1 FROM public.branches b
    JOIN public.provider_members pm ON pm.provider_id = b.provider_id
    WHERE b.id = p_branch_id
      AND pm.user_id = (SELECT auth.uid())
      AND pm.status = 'active'
      AND (p_role_codes IS NULL OR pm.role_code = ANY(p_role_codes))
  );
$$;

CREATE OR REPLACE FUNCTION public.is_public_provider(p_provider_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT EXISTS (SELECT 1 FROM public.providers p WHERE p.id = p_provider_id AND p.status = 'verified');
$$;

CREATE OR REPLACE FUNCTION public.is_public_branch(p_branch_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.branches b
    WHERE b.id = p_branch_id AND b.status = 'active' AND public.is_public_provider(b.provider_id)
  );
$$;

CREATE OR REPLACE FUNCTION public.is_public_room(p_room_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.hotel_rooms r
    WHERE r.id = p_room_id AND r.status = 'active' AND public.is_public_branch(r.branch_id)
  );
$$;

CREATE OR REPLACE FUNCTION public.is_public_doctor(p_doctor_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.doctors d
    WHERE d.id = p_doctor_id AND d.status = 'verified' AND public.is_public_branch(d.branch_id)
  );
$$;

CREATE OR REPLACE FUNCTION public.is_booking_owner(p_booking_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.bookings b
    WHERE b.id = p_booking_id AND b.customer_id = (SELECT auth.uid())
  );
$$;

CREATE OR REPLACE FUNCTION public.is_booking_staff(p_booking_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT public.is_platform_admin() OR EXISTS (
    SELECT 1 FROM public.bookings b
    WHERE b.id = p_booking_id AND public.is_branch_staff(b.branch_id)
  );
$$;

-- ---------------------------------------------------------------------------
-- Integrity triggers
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.set_branch_geography()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.location := ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::GEOGRAPHY;
  RETURN NEW;
END;
$$;

CREATE TRIGGER branches_set_geography
  BEFORE INSERT OR UPDATE OF latitude, longitude ON public.branches
  FOR EACH ROW EXECUTE FUNCTION public.set_branch_geography();

CREATE OR REPLACE FUNCTION public.sync_branch_organization()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  SELECT p.organization_id INTO NEW.organization_id
  FROM public.providers p WHERE p.id = NEW.provider_id;
  RETURN NEW;
END;
$$;

CREATE TRIGGER branches_sync_organization
  BEFORE INSERT OR UPDATE OF provider_id ON public.branches
  FOR EACH ROW EXECUTE FUNCTION public.sync_branch_organization();

CREATE OR REPLACE FUNCTION public.guard_provider_identity()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.organization_id IS DISTINCT FROM OLD.organization_id THEN
    RAISE EXCEPTION 'provider organization is immutable';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER providers_guard_identity
  BEFORE UPDATE ON public.providers
  FOR EACH ROW EXECUTE FUNCTION public.guard_provider_identity();

CREATE OR REPLACE FUNCTION public.guard_branch_identity()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.provider_id IS DISTINCT FROM OLD.provider_id THEN
    RAISE EXCEPTION 'branch provider is immutable';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER branches_guard_identity
  BEFORE UPDATE ON public.branches
  FOR EACH ROW EXECUTE FUNCTION public.guard_branch_identity();

CREATE OR REPLACE FUNCTION public.guard_booking_identity()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.customer_id IS DISTINCT FROM OLD.customer_id OR NEW.branch_id IS DISTINCT FROM OLD.branch_id THEN
    RAISE EXCEPTION 'booking customer and branch are immutable';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER bookings_guard_identity
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_identity();

CREATE OR REPLACE FUNCTION public.guard_booking_detail_identity()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.booking_id IS DISTINCT FROM OLD.booking_id THEN
    RAISE EXCEPTION 'booking_id is immutable';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER hotel_details_guard_identity
  BEFORE UPDATE ON public.hotel_booking_details
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_detail_identity();

CREATE TRIGGER clinic_details_guard_identity
  BEFORE UPDATE ON public.clinic_booking_details
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_detail_identity();

CREATE OR REPLACE FUNCTION public.sync_provider_verification_status()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
BEGIN
  IF NEW.subject_type = 'provider' AND NEW.provider_id IS NOT NULL THEN
    UPDATE public.providers
    SET verification_status = CASE
          WHEN NEW.status IN ('verified') THEN 'verified'
          WHEN NEW.status IN ('rejected') THEN 'rejected'
          WHEN NEW.status IN ('suspended') THEN 'suspended'
          WHEN NEW.status IN ('under_review') THEN 'under_review'
          ELSE 'pending'
        END,
        status = CASE
          WHEN NEW.status = 'verified' THEN 'verified'
          WHEN NEW.status = 'rejected' THEN 'rejected'
          WHEN NEW.status = 'suspended' THEN 'suspended'
          ELSE status
        END
    WHERE id = NEW.provider_id;
  ELSIF NEW.subject_type = 'doctor' THEN
    UPDATE public.doctors
    SET status = CASE
          WHEN NEW.status = 'verified' THEN 'verified'
          WHEN NEW.status IN ('suspended', 'rejected', 'under_review') THEN 'pending'
          ELSE status
        END
    WHERE id = NEW.subject_id;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER verifications_sync_status
  AFTER INSERT OR UPDATE OF status ON public.verifications
  FOR EACH ROW EXECUTE FUNCTION public.sync_provider_verification_status();

CREATE OR REPLACE FUNCTION public.enforce_hotel_room_availability()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
DECLARE
  v_guest_limit INTEGER;
  v_room_branch UUID;
  v_booking_branch UUID;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext(NEW.room_id::TEXT));

  SELECT r.guest_limit, r.branch_id INTO v_guest_limit, v_room_branch
  FROM public.hotel_rooms r WHERE r.id = NEW.room_id AND r.status = 'active';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'room is not bookable';
  END IF;
  IF NEW.guest_count > v_guest_limit THEN
    RAISE EXCEPTION 'guest_count exceeds room capacity';
  END IF;

  SELECT b.branch_id INTO v_booking_branch FROM public.bookings b WHERE b.id = NEW.booking_id;
  IF v_booking_branch IS DISTINCT FROM v_room_branch THEN
    RAISE EXCEPTION 'room does not belong to the booking branch';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.room_availability a
    WHERE a.room_id = NEW.room_id
      AND a.date >= NEW.check_in
      AND a.date < NEW.check_out
      AND a.is_available = FALSE
  ) THEN
    RAISE EXCEPTION 'room is blocked for the selected dates';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.hotel_booking_details d
    JOIN public.bookings b ON b.id = d.booking_id
    WHERE d.room_id = NEW.room_id
      AND d.id IS DISTINCT FROM NEW.id
      AND d.released_at IS NULL
      AND b.status IN ('pending', 'confirmed')
      AND b.id IS DISTINCT FROM NEW.booking_id
      AND d.check_in < NEW.check_out
      AND d.check_out > NEW.check_in
  ) THEN
    RAISE EXCEPTION 'room already reserved for the selected dates';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER hotel_details_check_availability
  BEFORE INSERT OR UPDATE ON public.hotel_booking_details
  FOR EACH ROW EXECUTE FUNCTION public.enforce_hotel_room_availability();

CREATE OR REPLACE FUNCTION public.enforce_appointment_slot_capacity()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
DECLARE
  v_capacity INTEGER;
  v_slot_doctor UUID;
  v_booked INTEGER;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext(NEW.appointment_slot_id::TEXT));

  SELECT s.capacity, s.doctor_id INTO v_capacity, v_slot_doctor
  FROM public.appointment_slots s
  WHERE s.id = NEW.appointment_slot_id AND s.status = 'open' FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'appointment slot is not open';
  END IF;
  IF NEW.doctor_id IS DISTINCT FROM v_slot_doctor THEN
    RAISE EXCEPTION 'appointment slot belongs to a different doctor';
  END IF;

  SELECT COUNT(*) INTO v_booked
  FROM public.clinic_booking_details d
  JOIN public.bookings b ON b.id = d.booking_id
  WHERE d.appointment_slot_id = NEW.appointment_slot_id
    AND d.id IS DISTINCT FROM NEW.id
    AND d.released_at IS NULL
    AND b.status IN ('pending', 'confirmed');

  IF v_booked >= v_capacity THEN
    RAISE EXCEPTION 'appointment slot is fully booked';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER clinic_details_check_capacity
  BEFORE INSERT OR UPDATE ON public.clinic_booking_details
  FOR EACH ROW EXECUTE FUNCTION public.enforce_appointment_slot_capacity();

CREATE OR REPLACE FUNCTION public.record_booking_status_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
BEGIN
  IF TG_OP = 'INSERT' OR NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO public.booking_status_history (booking_id, from_status, to_status, changed_by)
    VALUES (
      NEW.id,
      CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE OLD.status END,
      NEW.status,
      (SELECT auth.uid())
    );
    IF TG_OP = 'UPDATE' AND NEW.status IN ('cancelled', 'expired') THEN
      UPDATE public.hotel_booking_details
      SET released_at = COALESCE(released_at, NOW())
      WHERE booking_id = NEW.id AND released_at IS NULL;
      UPDATE public.clinic_booking_details
      SET released_at = COALESCE(released_at, NOW())
      WHERE booking_id = NEW.id AND released_at IS NULL;
    END IF;
  END IF;
  RETURN NULL;
END;
$$;

CREATE TRIGGER bookings_record_status_change
  AFTER INSERT OR UPDATE OF status ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.record_booking_status_change();

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER users_touch_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER customer_profiles_touch_updated_at BEFORE UPDATE ON public.customer_profiles FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER organizations_touch_updated_at BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER providers_touch_updated_at BEFORE UPDATE ON public.providers FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER branches_touch_updated_at BEFORE UPDATE ON public.branches FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER provider_members_touch_updated_at BEFORE UPDATE ON public.provider_members FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER provider_documents_touch_updated_at BEFORE UPDATE ON public.provider_documents FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER opening_hours_touch_updated_at BEFORE UPDATE ON public.opening_hours FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER room_types_touch_updated_at BEFORE UPDATE ON public.room_types FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER hotel_rooms_touch_updated_at BEFORE UPDATE ON public.hotel_rooms FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER room_availability_touch_updated_at BEFORE UPDATE ON public.room_availability FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER room_prices_touch_updated_at BEFORE UPDATE ON public.room_prices FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER departments_touch_updated_at BEFORE UPDATE ON public.departments FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER doctors_touch_updated_at BEFORE UPDATE ON public.doctors FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER doctor_credentials_touch_updated_at BEFORE UPDATE ON public.doctor_credentials FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER verifications_touch_updated_at BEFORE UPDATE ON public.verifications FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER services_touch_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER appointment_slots_touch_updated_at BEFORE UPDATE ON public.appointment_slots FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER bookings_touch_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER booking_items_touch_updated_at BEFORE UPDATE ON public.booking_items FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER payments_touch_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER hotel_details_touch_updated_at BEFORE UPDATE ON public.hotel_booking_details FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER clinic_details_touch_updated_at BEFORE UPDATE ON public.clinic_booking_details FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER reviews_touch_updated_at BEFORE UPDATE ON public.reviews FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER support_tickets_touch_updated_at BEFORE UPDATE ON public.support_tickets FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

GRANT USAGE ON SCHEMA public TO anon, authenticated;

ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "roles are readable" ON public.roles FOR SELECT TO anon, authenticated USING (TRUE);
REVOKE INSERT, UPDATE, DELETE ON public.roles FROM anon, authenticated;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users read self or admin" ON public.users FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR public.is_platform_admin());
CREATE POLICY "users insert self" ON public.users FOR INSERT TO authenticated
  WITH CHECK (id = (SELECT auth.uid()));
CREATE POLICY "users update self" ON public.users FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid())) WITH CHECK (id = (SELECT auth.uid()));
REVOKE UPDATE, DELETE ON public.users FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.users TO authenticated;
GRANT UPDATE (full_name, phone, email, avatar_url) ON public.users TO authenticated;

ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "customers manage own profile" ON public.customer_profiles FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_platform_admin())
  WITH CHECK (user_id = (SELECT auth.uid()) OR public.is_platform_admin());
REVOKE ALL ON public.customer_profiles FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.customer_profiles TO authenticated;

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "organization owners and admins read" ON public.organizations FOR SELECT TO authenticated
  USING (owner_user_id = (SELECT auth.uid()) OR public.is_platform_admin());
CREATE POLICY "owners create organizations" ON public.organizations FOR INSERT TO authenticated
  WITH CHECK (owner_user_id = (SELECT auth.uid()) OR public.is_platform_admin());
CREATE POLICY "owners update organizations" ON public.organizations FOR UPDATE TO authenticated
  USING (owner_user_id = (SELECT auth.uid()) OR public.is_platform_admin())
  WITH CHECK (owner_user_id = (SELECT auth.uid()) OR public.is_platform_admin());
REVOKE ALL ON public.organizations FROM anon;
REVOKE DELETE ON public.organizations FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.organizations TO authenticated;

ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "verified providers are public" ON public.providers FOR SELECT TO anon, authenticated
  USING (status = 'verified' OR public.is_provider_member(id));
CREATE POLICY "owners create providers" ON public.providers FOR INSERT TO authenticated
  WITH CHECK (owner_user_id = (SELECT auth.uid()) OR public.is_platform_admin());
CREATE POLICY "provider owners and managers update" ON public.providers FOR UPDATE TO authenticated
  USING (public.is_provider_member(id, ARRAY['owner', 'manager']))
  WITH CHECK (public.is_provider_member(id, ARRAY['owner', 'manager']));
REVOKE DELETE ON public.providers FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.providers TO authenticated;
GRANT SELECT ON public.providers TO anon;

ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "branches of verified providers are public" ON public.branches FOR SELECT TO anon, authenticated
  USING (public.is_public_branch(id) OR public.is_provider_member(provider_id));
CREATE POLICY "provider staff create branches" ON public.branches FOR INSERT TO authenticated
  WITH CHECK (public.is_provider_member(provider_id, ARRAY['owner', 'manager']));
CREATE POLICY "provider staff update branches" ON public.branches FOR UPDATE TO authenticated
  USING (public.is_provider_member(provider_id, ARRAY['owner', 'manager']))
  WITH CHECK (public.is_provider_member(provider_id, ARRAY['owner', 'manager']));
REVOKE DELETE ON public.branches FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.branches TO authenticated;
GRANT SELECT ON public.branches TO anon;

ALTER TABLE public.provider_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "members read own provider membership" ON public.provider_members FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_provider_member(provider_id));
CREATE POLICY "owners manage members" ON public.provider_members FOR ALL TO authenticated
  USING (public.is_provider_member(provider_id, ARRAY['owner', 'manager']))
  WITH CHECK (public.is_provider_member(provider_id, ARRAY['owner', 'manager']));
REVOKE ALL ON public.provider_members FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.provider_members TO authenticated;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users read own roles" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_platform_admin());
REVOKE ALL ON public.user_roles FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.user_roles FROM authenticated;
GRANT SELECT ON public.user_roles TO authenticated;

ALTER TABLE public.provider_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "provider documents are private" ON public.provider_documents FOR SELECT TO authenticated
  USING (public.is_provider_member(provider_id));
CREATE POLICY "provider staff upload documents" ON public.provider_documents FOR INSERT TO authenticated
  WITH CHECK (public.is_provider_member(provider_id, ARRAY['owner', 'manager', 'clinic_admin']));
CREATE POLICY "provider staff update documents" ON public.provider_documents FOR UPDATE TO authenticated
  USING (public.is_provider_member(provider_id, ARRAY['owner', 'manager', 'clinic_admin']))
  WITH CHECK (public.is_provider_member(provider_id, ARRAY['owner', 'manager', 'clinic_admin']));
REVOKE ALL ON public.provider_documents FROM anon;
REVOKE DELETE ON public.provider_documents FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.provider_documents TO authenticated;

ALTER TABLE public.verifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "verification subjects read own records" ON public.verifications FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR (subject_type = 'provider' AND public.is_provider_member(provider_id))
    OR (subject_type = 'branch' AND public.is_branch_staff(subject_id))
    OR (subject_type = 'doctor' AND EXISTS (
      SELECT 1 FROM public.doctors d WHERE d.id = subject_id AND d.user_id = (SELECT auth.uid())
    ))
  );
CREATE POLICY "providers submit verification requests" ON public.verifications FOR INSERT TO authenticated
  WITH CHECK (
    status = 'pending'
    AND (
      (subject_type = 'provider' AND public.is_provider_member(provider_id))
      OR (subject_type = 'branch' AND public.is_branch_staff(subject_id))
    )
  );
REVOKE ALL ON public.verifications FROM anon;
REVOKE UPDATE, DELETE ON public.verifications FROM authenticated;
GRANT SELECT, INSERT ON public.verifications TO authenticated;

ALTER TABLE public.opening_hours ENABLE ROW LEVEL SECURITY;
CREATE POLICY "opening hours of verified branches are public" ON public.opening_hours FOR SELECT TO anon, authenticated
  USING (public.is_public_branch(branch_id) OR public.is_branch_staff(branch_id));
CREATE POLICY "branch staff manage opening hours" ON public.opening_hours FOR ALL TO authenticated
  USING (public.is_branch_staff(branch_id)) WITH CHECK (public.is_branch_staff(branch_id));
REVOKE ALL ON public.opening_hours FROM anon;
GRANT SELECT ON public.opening_hours TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.opening_hours TO authenticated;

ALTER TABLE public.room_types ENABLE ROW LEVEL SECURITY;
CREATE POLICY "room types of verified providers are public" ON public.room_types FOR SELECT TO anon, authenticated
  USING (public.is_public_provider(provider_id) OR public.is_provider_member(provider_id));
CREATE POLICY "provider staff manage room types" ON public.room_types FOR ALL TO authenticated
  USING (public.is_provider_member(provider_id)) WITH CHECK (public.is_provider_member(provider_id));
REVOKE ALL ON public.room_types FROM anon;
GRANT SELECT ON public.room_types TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.room_types TO authenticated;

ALTER TABLE public.hotel_rooms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rooms of verified branches are public" ON public.hotel_rooms FOR SELECT TO anon, authenticated
  USING (public.is_public_branch(branch_id) OR public.is_branch_staff(branch_id));
CREATE POLICY "branch staff manage rooms" ON public.hotel_rooms FOR ALL TO authenticated
  USING (public.is_branch_staff(branch_id)) WITH CHECK (public.is_branch_staff(branch_id));
REVOKE ALL ON public.hotel_rooms FROM anon;
GRANT SELECT ON public.hotel_rooms TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hotel_rooms TO authenticated;

ALTER TABLE public.room_availability ENABLE ROW LEVEL SECURITY;
CREATE POLICY "availability of public rooms is readable" ON public.room_availability FOR SELECT TO anon, authenticated
  USING (public.is_public_room(room_id) OR EXISTS (
    SELECT 1 FROM public.hotel_rooms r WHERE r.id = room_id AND public.is_branch_staff(r.branch_id)
  ));
CREATE POLICY "branch staff manage availability" ON public.room_availability FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.hotel_rooms r WHERE r.id = room_id AND public.is_branch_staff(r.branch_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.hotel_rooms r WHERE r.id = room_id AND public.is_branch_staff(r.branch_id)));
REVOKE ALL ON public.room_availability FROM anon;
GRANT SELECT ON public.room_availability TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.room_availability TO authenticated;

ALTER TABLE public.room_prices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "prices of public rooms are readable" ON public.room_prices FOR SELECT TO anon, authenticated
  USING (public.is_public_room(room_id) OR EXISTS (
    SELECT 1 FROM public.hotel_rooms r WHERE r.id = room_id AND public.is_branch_staff(r.branch_id)
  ));
CREATE POLICY "branch staff manage prices" ON public.room_prices FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.hotel_rooms r WHERE r.id = room_id AND public.is_branch_staff(r.branch_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.hotel_rooms r WHERE r.id = room_id AND public.is_branch_staff(r.branch_id)));
REVOKE ALL ON public.room_prices FROM anon;
GRANT SELECT ON public.room_prices TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.room_prices TO authenticated;

ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "departments of verified branches are public" ON public.departments FOR SELECT TO anon, authenticated
  USING (public.is_public_branch(branch_id) OR public.is_branch_staff(branch_id));
CREATE POLICY "branch staff manage departments" ON public.departments FOR ALL TO authenticated
  USING (public.is_branch_staff(branch_id)) WITH CHECK (public.is_branch_staff(branch_id));
REVOKE ALL ON public.departments FROM anon;
GRANT SELECT ON public.departments TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.departments TO authenticated;

ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "verified doctors are public" ON public.doctors FOR SELECT TO anon, authenticated
  USING (public.is_public_doctor(id) OR public.is_branch_staff(branch_id) OR user_id = (SELECT auth.uid()));
CREATE POLICY "branch staff manage doctors" ON public.doctors FOR ALL TO authenticated
  USING (public.is_branch_staff(branch_id)) WITH CHECK (public.is_branch_staff(branch_id));
REVOKE ALL ON public.doctors FROM anon;
GRANT SELECT ON public.doctors TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.doctors TO authenticated;

ALTER TABLE public.doctor_credentials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "doctor credentials are private" ON public.doctor_credentials FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR EXISTS (SELECT 1 FROM public.doctors d WHERE d.id = doctor_id AND (
      d.user_id = (SELECT auth.uid()) OR public.is_branch_staff(d.branch_id)
    ))
  );
CREATE POLICY "doctors submit credentials" ON public.doctor_credentials FOR INSERT TO authenticated
  WITH CHECK (
    status = 'pending'
    AND EXISTS (SELECT 1 FROM public.doctors d WHERE d.id = doctor_id AND (
      d.user_id = (SELECT auth.uid()) OR public.is_branch_staff(d.branch_id)
    ))
  );
REVOKE ALL ON public.doctor_credentials FROM anon;
REVOKE UPDATE, DELETE ON public.doctor_credentials FROM authenticated;
GRANT SELECT, INSERT ON public.doctor_credentials TO authenticated;

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "services of verified branches are public" ON public.services FOR SELECT TO anon, authenticated
  USING (public.is_public_branch(branch_id) OR public.is_branch_staff(branch_id));
CREATE POLICY "branch staff manage services" ON public.services FOR ALL TO authenticated
  USING (public.is_branch_staff(branch_id)) WITH CHECK (public.is_branch_staff(branch_id));
REVOKE ALL ON public.services FROM anon;
GRANT SELECT ON public.services TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.services TO authenticated;

ALTER TABLE public.appointment_slots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "appointment slots of verified branches are public" ON public.appointment_slots FOR SELECT TO anon, authenticated
  USING (EXISTS (
    SELECT 1 FROM public.doctors d
    WHERE d.id = doctor_id AND (public.is_public_doctor(d.id) OR public.is_branch_staff(d.branch_id))
  ));
CREATE POLICY "branch staff manage appointment slots" ON public.appointment_slots FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.doctors d WHERE d.id = doctor_id AND public.is_branch_staff(d.branch_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.doctors d WHERE d.id = doctor_id AND public.is_branch_staff(d.branch_id)));
REVOKE ALL ON public.appointment_slots FROM anon;
GRANT SELECT ON public.appointment_slots TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.appointment_slots TO authenticated;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "customers and branch staff read bookings" ON public.bookings FOR SELECT TO authenticated
  USING (public.is_booking_owner(id) OR public.is_booking_staff(id));
CREATE POLICY "customers create own bookings" ON public.bookings FOR INSERT TO authenticated
  WITH CHECK (customer_id = (SELECT auth.uid()) AND status = 'pending');
CREATE POLICY "customers cancel own bookings" ON public.bookings FOR UPDATE TO authenticated
  USING (public.is_booking_owner(id) AND status IN ('pending', 'confirmed'))
  WITH CHECK (public.is_booking_owner(id) AND status IN ('cancelled', 'completed'));
CREATE POLICY "branch staff manage bookings" ON public.bookings FOR UPDATE TO authenticated
  USING (public.is_booking_staff(id)) WITH CHECK (public.is_booking_staff(id));
REVOKE ALL ON public.bookings FROM anon;
REVOKE DELETE ON public.bookings FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.bookings TO authenticated;

ALTER TABLE public.booking_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "booking items follow booking access" ON public.booking_items FOR SELECT TO authenticated
  USING (public.is_booking_owner(booking_id) OR public.is_booking_staff(booking_id));
CREATE POLICY "customers add booking items" ON public.booking_items FOR INSERT TO authenticated
  WITH CHECK (public.is_booking_owner(booking_id));
CREATE POLICY "staff manage booking items" ON public.booking_items FOR ALL TO authenticated
  USING (public.is_booking_staff(booking_id)) WITH CHECK (public.is_booking_staff(booking_id));
REVOKE ALL ON public.booking_items FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.booking_items TO authenticated;

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "payment parties read payments" ON public.payments FOR SELECT TO authenticated
  USING (public.is_booking_owner(booking_id) OR public.is_booking_staff(booking_id));
CREATE POLICY "customers start payments" ON public.payments FOR INSERT TO authenticated
  WITH CHECK (public.is_booking_owner(booking_id) AND status = 'pending');
CREATE POLICY "staff manage payments" ON public.payments FOR UPDATE TO authenticated
  USING (public.is_booking_staff(booking_id)) WITH CHECK (public.is_booking_staff(booking_id));
REVOKE ALL ON public.payments FROM anon;
REVOKE DELETE ON public.payments FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.payments TO authenticated;

ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "payment transactions are readable by parties" ON public.payment_transactions FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.payments p
    WHERE p.id = payment_id AND (public.is_booking_owner(p.booking_id) OR public.is_booking_staff(p.booking_id))
  ));
REVOKE ALL ON public.payment_transactions FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.payment_transactions FROM authenticated;
GRANT SELECT ON public.payment_transactions TO authenticated;

ALTER TABLE public.booking_status_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "booking history is readable by parties" ON public.booking_status_history FOR SELECT TO authenticated
  USING (public.is_booking_owner(booking_id) OR public.is_booking_staff(booking_id));
REVOKE ALL ON public.booking_status_history FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.booking_status_history FROM authenticated;
GRANT SELECT ON public.booking_status_history TO authenticated;

ALTER TABLE public.hotel_booking_details ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hotel booking details are readable by parties" ON public.hotel_booking_details FOR SELECT TO authenticated
  USING (public.is_booking_owner(booking_id) OR public.is_booking_staff(booking_id));
CREATE POLICY "customers add hotel booking details" ON public.hotel_booking_details FOR INSERT TO authenticated
  WITH CHECK (public.is_booking_owner(booking_id));
CREATE POLICY "staff manage hotel booking details" ON public.hotel_booking_details FOR UPDATE TO authenticated
  USING (public.is_booking_staff(booking_id)) WITH CHECK (public.is_booking_staff(booking_id));
REVOKE ALL ON public.hotel_booking_details FROM anon;
REVOKE DELETE ON public.hotel_booking_details FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.hotel_booking_details TO authenticated;

ALTER TABLE public.clinic_booking_details ENABLE ROW LEVEL SECURITY;
CREATE POLICY "clinic booking details are readable by parties" ON public.clinic_booking_details FOR SELECT TO authenticated
  USING (public.is_booking_owner(booking_id) OR public.is_booking_staff(booking_id));
CREATE POLICY "customers add clinic booking details" ON public.clinic_booking_details FOR INSERT TO authenticated
  WITH CHECK (public.is_booking_owner(booking_id));
CREATE POLICY "staff manage clinic booking details" ON public.clinic_booking_details FOR UPDATE TO authenticated
  USING (public.is_booking_staff(booking_id)) WITH CHECK (public.is_booking_staff(booking_id));
REVOKE ALL ON public.clinic_booking_details FROM anon;
REVOKE DELETE ON public.clinic_booking_details FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.clinic_booking_details TO authenticated;

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "approved reviews are public" ON public.reviews FOR SELECT TO anon, authenticated
  USING (status = 'approved' OR public.is_booking_owner(booking_id) OR public.is_branch_staff(branch_id));
CREATE POLICY "customers review own bookings" ON public.reviews FOR INSERT TO authenticated
  WITH CHECK (
    customer_id = (SELECT auth.uid())
    AND status = 'pending'
    AND EXISTS (SELECT 1 FROM public.bookings b WHERE b.id = booking_id AND b.customer_id = (SELECT auth.uid()) AND b.status = 'completed')
  );
CREATE POLICY "customers edit pending reviews" ON public.reviews FOR UPDATE TO authenticated
  USING (customer_id = (SELECT auth.uid()) AND status = 'pending')
  WITH CHECK (customer_id = (SELECT auth.uid()) AND status = 'pending');
REVOKE ALL ON public.reviews FROM anon;
REVOKE DELETE ON public.reviews FROM authenticated;
GRANT SELECT ON public.reviews TO anon;
GRANT SELECT, INSERT, UPDATE ON public.reviews TO authenticated;

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users read own notifications" ON public.notifications FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_platform_admin());
CREATE POLICY "users mark notifications read" ON public.notifications FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
REVOKE ALL ON public.notifications FROM anon;
REVOKE INSERT, DELETE ON public.notifications FROM authenticated;
REVOKE UPDATE ON public.notifications FROM authenticated;
GRANT SELECT ON public.notifications TO authenticated;
GRANT UPDATE (read_at) ON public.notifications TO authenticated;

ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users manage own favorites" ON public.favorites FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
REVOKE ALL ON public.favorites FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.favorites TO authenticated;

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "only admins read audit logs" ON public.audit_logs FOR SELECT TO authenticated
  USING (public.is_platform_admin());
REVOKE ALL ON public.audit_logs FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.audit_logs FROM authenticated;
GRANT SELECT ON public.audit_logs TO authenticated;

ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users and admins read support tickets" ON public.support_tickets FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR public.is_platform_admin());
CREATE POLICY "users create support tickets" ON public.support_tickets FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));
CREATE POLICY "users edit own open tickets" ON public.support_tickets FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()) AND status = 'open')
  WITH CHECK (user_id = (SELECT auth.uid()) AND status = 'open');
REVOKE ALL ON public.support_tickets FROM anon;
REVOKE DELETE ON public.support_tickets FROM authenticated;
GRANT SELECT, INSERT, UPDATE ON public.support_tickets TO authenticated;

-- ---------------------------------------------------------------------------
-- Platform role lookup values (configuration, not business data)
-- ---------------------------------------------------------------------------

INSERT INTO public.roles (code, label, description) VALUES
  ('customer', 'Customer', 'Searches, books, pays and reviews'),
  ('organization_owner', 'Organization owner', 'Manages an organization and its providers'),
  ('branch_manager', 'Branch manager', 'Manages a single branch'),
  ('hotel_receptionist', 'Hotel receptionist', 'Manages hotel reservations'),
  ('clinic_administrator', 'Clinic administrator', 'Manages clinic operations'),
  ('doctor', 'Doctor', 'Views assigned appointments'),
  ('admin', 'Platform admin', 'Verifies and manages the platform'),
  ('super_admin', 'Super admin', 'Manages all platform settings')
ON CONFLICT (code) DO NOTHING;
