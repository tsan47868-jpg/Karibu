-- Create Karibu application profiles automatically after InsForge auth signup.
CREATE OR REPLACE FUNCTION public.handle_new_karibu_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
BEGIN
  INSERT INTO public.users (id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NULLIF(NEW.profile->>'name', ''), split_part(COALESCE(NEW.email, ''), '@', 1)),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.customer_profiles (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_karibu_user();

-- Backfill accounts that were created before the signup hook was added.
INSERT INTO public.users (id, full_name, email)
SELECT
  u.id,
  COALESCE(NULLIF(u.profile->>'name', ''), split_part(COALESCE(u.email, ''), '@', 1)),
  u.email
FROM auth.users u
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.customer_profiles (user_id)
SELECT u.id
FROM auth.users u
ON CONFLICT (user_id) DO NOTHING;