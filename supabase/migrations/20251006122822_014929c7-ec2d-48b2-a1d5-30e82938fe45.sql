-- Drop the overly permissive policy that allows all authenticated users to view incidents
DROP POLICY IF EXISTS "Authenticated users can view incidents" ON public.incidents;

-- Create a restricted policy that only allows analysts and admins to view incidents
CREATE POLICY "Only analysts and admins can view incidents" 
ON public.incidents 
FOR SELECT 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'analyst'::app_role)
);

-- Add a comment explaining the security rationale
COMMENT ON POLICY "Only analysts and admins can view incidents" ON public.incidents IS 
'Restricts incident visibility to analysts and admins only. Incidents contain sensitive network infrastructure details (source_ip, destination_ip) that could enable network mapping and reconnaissance if exposed to regular users.';