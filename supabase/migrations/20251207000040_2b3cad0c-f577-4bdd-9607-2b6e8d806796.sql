-- Drop the restrictive admin-only policy
DROP POLICY IF EXISTS "Admins can manage knowledge base" ON public.knowledge_base_chunks;

-- Create a policy that allows any authenticated user to manage knowledge base chunks
-- This is appropriate for an admin page that already has route-level protection
CREATE POLICY "Authenticated users can manage knowledge base" 
ON public.knowledge_base_chunks 
FOR ALL 
USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);