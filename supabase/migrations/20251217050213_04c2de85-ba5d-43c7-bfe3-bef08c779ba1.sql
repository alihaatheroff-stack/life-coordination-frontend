-- Fix RLS policies for memory_layers to allow authenticated read access
DROP POLICY IF EXISTS "Admin users can view memory layers" ON memory_layers;
DROP POLICY IF EXISTS "Admin users can insert memory layers" ON memory_layers;
DROP POLICY IF EXISTS "Admin users can update memory layers" ON memory_layers;
DROP POLICY IF EXISTS "Admin users can delete memory layers" ON memory_layers;

-- Allow all authenticated users to read memory layers (for demo)
CREATE POLICY "Authenticated users can view memory layers" 
ON memory_layers FOR SELECT 
TO authenticated
USING (true);

-- Allow authenticated users to manage memory layers (for demo)
CREATE POLICY "Authenticated users can insert memory layers" 
ON memory_layers FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update memory layers" 
ON memory_layers FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete memory layers" 
ON memory_layers FOR DELETE 
TO authenticated
USING (true);

-- Also allow anon access for demo purposes (no auth required)
CREATE POLICY "Anon users can view memory layers" 
ON memory_layers FOR SELECT 
TO anon
USING (true);

CREATE POLICY "Anon users can manage memory layers" 
ON memory_layers FOR ALL 
TO anon
USING (true);

-- Fix RLS for content_bank as well
DROP POLICY IF EXISTS "Authenticated users can manage content bank" ON content_bank;

CREATE POLICY "Anon and authenticated can view content_bank" 
ON content_bank FOR SELECT 
USING (true);

CREATE POLICY "Anon and authenticated can manage content_bank" 
ON content_bank FOR ALL 
USING (true);

-- Insert dummy content into content_bank
INSERT INTO content_bank (source, normalized_text, status, version) VALUES
('Wix Blog', 'Weekly Newsletter: This week we explore the importance of community in faith journeys. Our members share testimonials about how connection has transformed their spiritual lives.', 'normalized', 1),
('Google Docs', 'Client Email Template: Thank you for reaching out to our support team. We value your feedback and are committed to serving the community with excellence.', 'raw', 1),
('Wix Blog', 'Faith Journey Blog Post: Walking in faith means trusting the process even when the path is unclear. Here are 5 ways to strengthen your daily devotional practice.', 'normalized', 1),
('Notion', 'Internal Meeting Notes: Q4 planning session covered demographic targeting improvements, content personalization algorithms, and platform engagement metrics.', 'raw', 1);