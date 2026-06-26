-- Add status column to user_documents table
ALTER TABLE public.user_documents 
ADD COLUMN status text NOT NULL DEFAULT 'pending';

-- Add check constraint for valid statuses
ALTER TABLE public.user_documents 
ADD CONSTRAINT user_documents_status_check 
CHECK (status IN ('pending', 'approved', 'rejected'));

-- Add reviewed_at and reviewed_by columns for audit trail
ALTER TABLE public.user_documents 
ADD COLUMN reviewed_at timestamp with time zone,
ADD COLUMN reviewed_by uuid;

-- Create index for faster pending document queries
CREATE INDEX idx_user_documents_status ON public.user_documents(status);

-- Create RLS policy for admins to view all documents
CREATE POLICY "Admins can view all documents"
ON public.user_documents
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Create RLS policy for admins to update document status
CREATE POLICY "Admins can update document status"
ON public.user_documents
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));