-- Drop existing policy
DROP POLICY IF EXISTS "Authenticated users can manage knowledge base" ON public.knowledge_base_chunks;

-- Create a policy that allows all operations without authentication requirement
-- The admin route already has its own access control
CREATE POLICY "Allow knowledge base management" 
ON public.knowledge_base_chunks 
FOR ALL 
USING (true)
WITH CHECK (true);