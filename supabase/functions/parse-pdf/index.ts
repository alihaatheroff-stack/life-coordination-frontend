import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return new Response(JSON.stringify({ error: 'No file provided' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log(`Processing file: ${file.name}, size: ${file.size}, type: ${file.type}`);

    // Read file content
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // For text files, read directly
    if (file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
      const decoder = new TextDecoder();
      const content = decoder.decode(uint8Array);
      
      console.log(`Text file content length: ${content.length} characters`);
      
      // Split into chunks
      const chunks = splitIntoChunks(content, file.name);
      
      // Save to database
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      );
      
      let imported = 0;
      for (const chunk of chunks) {
        const { error } = await supabase
          .from('knowledge_base_chunks')
          .insert(chunk);
        
        if (error) {
          console.error('Insert error:', error);
        } else {
          imported++;
        }
      }
      
      console.log(`Imported ${imported} chunks from ${file.name}`);
      
      return new Response(JSON.stringify({ 
        success: true, 
        chunks: imported,
        message: `Imported ${imported} chunks from ${file.name}` 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    
    // For DOCX files, extract text from the XML content
    if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
        file.name.endsWith('.docx')) {
      console.log('Processing DOCX file...');
      
      // DOCX files are ZIP archives containing XML
      // We'll use a simple approach to extract text from the document.xml
      try {
        // Import JSZip-like functionality using fflate (lightweight)
        const { unzipSync } = await import("https://esm.sh/fflate@0.8.2");
        
        const unzipped = unzipSync(uint8Array);
        
        // Find the main document content
        let documentXml = '';
        for (const [path, content] of Object.entries(unzipped)) {
          if (path === 'word/document.xml') {
            const decoder = new TextDecoder();
            documentXml = decoder.decode(content as Uint8Array);
            break;
          }
        }
        
        if (!documentXml) {
          return new Response(JSON.stringify({ 
            error: 'Could not find document content in DOCX file',
            success: false
          }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        
        // Extract text from XML by removing tags and cleaning up
        let extractedText = documentXml
          // Extract text from <w:t> tags (Word text elements)
          .replace(/<w:t[^>]*>([^<]*)<\/w:t>/g, '$1')
          // Handle paragraph breaks
          .replace(/<\/w:p>/g, '\n\n')
          // Handle line breaks
          .replace(/<w:br[^>]*\/>/g, '\n')
          // Remove all remaining XML tags
          .replace(/<[^>]+>/g, '')
          // Decode HTML entities
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#x26;/g, '&')
          // Clean up whitespace
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        
        console.log(`Extracted ${extractedText.length} characters from DOCX`);
        
        if (extractedText.length < 50) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Could not extract sufficient text from DOCX file.',
            message: 'The document may be empty or contain only images.'
          }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        
        // Split into chunks and save
        const chunks = splitIntoChunks(extractedText, file.name);
        
        const supabase = createClient(
          Deno.env.get('SUPABASE_URL') ?? '',
          Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
        );
        
        let imported = 0;
        for (const chunk of chunks) {
          const { error } = await supabase
            .from('knowledge_base_chunks')
            .insert(chunk);
          
          if (error) {
            console.error('Insert error:', error.message, error.details);
          } else {
            imported++;
          }
        }
        
        console.log(`Imported ${imported} chunks from DOCX ${file.name}`);
        
        return new Response(JSON.stringify({ 
          success: true, 
          chunks: imported,
          message: `Imported ${imported} chunks from ${file.name}` 
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
        
      } catch (docxError) {
        console.error('DOCX processing error:', docxError);
        return new Response(JSON.stringify({ 
          error: 'Failed to process DOCX file: ' + (docxError instanceof Error ? docxError.message : 'Unknown error'),
          success: false
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }
    
    // For PDFs, use pdfjs to extract text
    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      // Since we can't use pdf.js in Deno directly, we'll use a different approach
      // Convert PDF to base64 and try to extract text patterns
      
      const base64 = btoa(String.fromCharCode(...uint8Array));
      
      // Try to extract text from PDF using regex patterns
      // This is a basic extraction - PDFs have text embedded in specific ways
      let extractedText = '';
      
      // Look for text streams in PDF
      const decoder = new TextDecoder('latin1');
      const pdfContent = decoder.decode(uint8Array);
      
      // Extract text between BT (begin text) and ET (end text) markers
      const textMatches = pdfContent.match(/BT[\s\S]*?ET/g) || [];
      
      for (const match of textMatches) {
        // Look for Tj and TJ operators (show text)
        const tjMatches = match.match(/\((.*?)\)\s*Tj/g) || [];
        const tjArrayMatches = match.match(/\[(.*?)\]\s*TJ/g) || [];
        
        for (const tj of tjMatches) {
          const text = tj.match(/\((.*?)\)/)?.[1] || '';
          extractedText += decodeEscapedText(text) + ' ';
        }
        
        for (const tja of tjArrayMatches) {
          const parts = tja.match(/\((.*?)\)/g) || [];
          for (const part of parts) {
            const text = part.slice(1, -1);
            extractedText += decodeEscapedText(text);
          }
          extractedText += ' ';
        }
      }
      
      // Clean up extracted text
      extractedText = extractedText
        .replace(/\s+/g, ' ')
        .replace(/[^\x20-\x7E\n]/g, '')
        .trim();
      
      console.log(`Extracted ${extractedText.length} characters from PDF`);
      
      if (extractedText.length < 100) {
        // If extraction failed, create a placeholder
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'PDF text extraction limited. Please paste the text content manually in the "Paste Text" tab.',
          message: 'PDF files require manual text extraction. Copy text from your PDF reader and paste it in the admin interface.'
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      // Split into chunks and save
      const chunks = splitIntoChunks(extractedText, file.name);
      
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      );
      
      let imported = 0;
      for (const chunk of chunks) {
        const { error } = await supabase
          .from('knowledge_base_chunks')
          .insert(chunk);
        
        if (!error) imported++;
      }
      
      return new Response(JSON.stringify({ 
        success: true, 
        chunks: imported,
        message: `Imported ${imported} chunks from ${file.name}` 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    
    return new Response(JSON.stringify({ error: 'Unsupported file type' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
    
  } catch (error) {
    console.error('Error processing file:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

function decodeEscapedText(text: string): string {
  return text
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\');
}

function splitIntoChunks(content: string, fileName: string): Array<{
  title: string;
  content: string;
  section_order: number;
  category: string | null;
}> {
  const chunks: Array<{
    title: string;
    content: string;
    section_order: number;
    category: string | null;
  }> = [];
  
  // Try splitting by markdown headers first
  let sections = content.split(/(?=^#{1,3}\s)/m).filter(s => s.trim().length > 20);
  
  // If no headers, split by double newlines
  if (sections.length <= 1) {
    sections = content.split(/\n\n+/).filter(s => s.trim().length > 20);
  }
  
  // If still too few sections, split by ~2000 character chunks
  if (sections.length <= 1 && content.length > 2000) {
    sections = [];
    for (let i = 0; i < content.length; i += 2000) {
      const chunk = content.slice(i, i + 2000);
      // Try to break at sentence or word boundary
      const lastPeriod = chunk.lastIndexOf('. ');
      const lastSpace = chunk.lastIndexOf(' ');
      const breakPoint = lastPeriod > 1500 ? lastPeriod + 1 : (lastSpace > 1500 ? lastSpace : chunk.length);
      sections.push(chunk.slice(0, breakPoint));
    }
  }
  
  // If content is short, use as single chunk
  if (sections.length === 0) {
    sections = [content];
  }
  
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i].trim();
    const lines = section.split('\n');
    let title = lines[0].replace(/^#+\s*/, '').trim().slice(0, 200);
    
    if (title.length < 3) {
      title = `${fileName} - Section ${i + 1}`;
    }
    
    const body = lines.length > 1 ? lines.slice(1).join('\n').trim() : section;
    
    chunks.push({
      title,
      content: body,
      section_order: i,
      category: null,
    });
  }
  
  return chunks;
}
