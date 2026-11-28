-- Karibu: tighten runtime privileges and make provider owners work without a membership row.

-- Provider owners are staff even if no provider_members row was created yet.
CREATE OR REPLACE FUNCTION public.is_provider_member(p_provider_id UUID, p_role_codes TEXT[] DEFAULT NULL::TEXT[])
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT public.is_platform_admin()
    OR EXISTS (
      SELECT 1 FROM public.providers p
      WHERE p.id = p_provider_id AND p.owner_user_id = (SELECT auth.uid())
    )
    OR EXISTS (
      SELECT 1 FROM public.provider_members pm
      WHERE pm.provider_id = p_provider_id
        AND pm.user_id = (SELECT auth.uid())
        AND pm.status = 'active'
        AND (p_role_codes IS NULL OR pm.role_code = ANY(p_role_codes))
    );
$$;

CREATE OR REPLACE FUNCTION public.is_branch_staff(p_branch_id UUID, p_role_codes TEXT[] DEFAULT NULL::TEXT[])
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog, public, pg_temp AS $$
  SELECT public.is_platform_admin()
    OR EXISTS (
      SELECT 1 FROM public.branches b
      JOIN public.providers p ON p.id = b.provider_id
      WHERE b.id = p_branch_id AND p.owner_user_id = (SELECT auth.uid())
    )
    OR EXISTS (
      SELECT 1 FROM public.branches b
      JOIN public.provider_members pm ON pm.provider_id = b.provider_id
      WHERE b.id = p_branch_id
        AND pm.user_id = (SELECT auth.uid())
        AND pm.status = 'active'
        AND (p_role_codes IS NULL OR pm.role_code = ANY(p_role_codes))
    );
$$;

-- Users may not change their own status or customer code.
REVOKE UPDATE ON public.users FROM authenticated;
GRANT UPDATE (full_name, phone, email, avatar_url) ON public.users TO authenticated;

-- Verification outcomes are admin-controlled, never client-controlled.
REVOKE UPDATE ON public.providers FROM authenticated;
GRANT UPDATE (name, phone, email, description) ON public.providers TO authenticated;

REVOKE UPDATE ON public.provider_documents FROM authenticated;
GRANT UPDATE (document_type, document_number, file_name, storage_key, url, issued_at, expires_at) ON public.provider_documents TO authenticated;

REVOKE UPDATE ON public.doctors FROM authenticated;
GRANT UPDATE (full_name, specialty, registration_number, bio, consultation_fee_cents, department_id) ON public.doctors TO authenticated;

-- Customers can cancel a booking, but cannot mark it completed or confirmed.
DROP POLICY IF EXISTS "customers cancel own bookings" ON public.bookings;
CREATE POLICY "customers cancel own bookings" ON public.bookings FOR UPDATE TO authenticated
  USING (public.is_booking_owner(id) AND status IN ('pending', 'confirmed'))
  WITH CHECK (public.is_booking_owner(id) AND status = 'cancelled');

-- Payments are created and updated by trusted backend code (admin key / edge functions).
DROP POLICY IF EXISTS "customers start payments" ON public.payments;
DROP POLICY IF EXISTS "staff manage payments" ON public.payments;
REVOKE INSERT, UPDATE ON public.payments FROM authenticated;
GRANT SELECT ON public.payments TO authenticated;
