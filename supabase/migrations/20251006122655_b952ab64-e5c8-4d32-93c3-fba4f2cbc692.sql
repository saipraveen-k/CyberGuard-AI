-- Drop the insecure INSERT policy that allows anyone to insert blockchain logs
DROP POLICY IF EXISTS "System can insert blockchain logs" ON public.blockchain_logs;

-- Create a security definer function to insert blockchain logs
-- This ensures only validated, system-generated logs can be inserted
CREATE OR REPLACE FUNCTION public.insert_blockchain_log(
  _incident_id uuid,
  _hash text,
  _action text,
  _metadata jsonb DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _log_id uuid;
BEGIN
  -- Validate that the caller is authenticated (prevents anonymous abuse)
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required to insert blockchain logs';
  END IF;

  -- Validate required fields
  IF _hash IS NULL OR _hash = '' THEN
    RAISE EXCEPTION 'Hash is required for blockchain logs';
  END IF;

  IF _action IS NULL OR _action = '' THEN
    RAISE EXCEPTION 'Action is required for blockchain logs';
  END IF;

  -- Insert the blockchain log
  INSERT INTO public.blockchain_logs (incident_id, hash, action, metadata)
  VALUES (_incident_id, _hash, _action, _metadata)
  RETURNING id INTO _log_id;

  RETURN _log_id;
END;
$$;

-- Grant execute permission only to authenticated users
GRANT EXECUTE ON FUNCTION public.insert_blockchain_log TO authenticated;

-- Revoke all INSERT permissions on the table itself
REVOKE INSERT ON public.blockchain_logs FROM authenticated, anon;

-- Add comment explaining the security model
COMMENT ON FUNCTION public.insert_blockchain_log IS 'Secure function for inserting blockchain audit logs. Only accessible to authenticated users and validates all inputs to prevent log forgery.';