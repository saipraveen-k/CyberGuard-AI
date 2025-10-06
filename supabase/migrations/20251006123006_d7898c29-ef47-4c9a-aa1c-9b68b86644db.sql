-- Add explicit denial policies for UPDATE and DELETE to preserve audit log integrity
-- These ensure that once created, blockchain logs cannot be modified or deleted by anyone

-- Deny all UPDATE operations on blockchain logs (audit logs must be immutable)
CREATE POLICY "Blockchain logs are immutable - no updates allowed" 
ON public.blockchain_logs 
FOR UPDATE 
USING (false);

-- Deny all DELETE operations on blockchain logs (audit logs must be permanent)
CREATE POLICY "Blockchain logs are permanent - no deletions allowed" 
ON public.blockchain_logs 
FOR DELETE 
USING (false);

-- Add comments explaining the immutability requirement
COMMENT ON POLICY "Blockchain logs are immutable - no updates allowed" ON public.blockchain_logs IS 
'Audit logs must never be modified after creation to maintain integrity of the audit trail. All UPDATE operations are denied.';

COMMENT ON POLICY "Blockchain logs are permanent - no deletions allowed" ON public.blockchain_logs IS 
'Audit logs must never be deleted to maintain complete audit trail. All DELETE operations are denied. Only INSERT is allowed via the insert_blockchain_log() function.';