import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Demographics list for content tailoring
const DEMOGRAPHICS = [
  { age_group: "teen_13_17", doctrine: "non_denominational", key: "teen_nondenominational" },
  { age_group: "teen_13_17", doctrine: "catholic", key: "teen_catholic" },
  { age_group: "teen_13_17", doctrine: "protestant", key: "teen_protestant" },
  { age_group: "young_adult", doctrine: "non_denominational", key: "youngadult_nondenominational" },
  { age_group: "young_adult", doctrine: "catholic", key: "youngadult_catholic" },
  { age_group: "young_adult", doctrine: "protestant", key: "youngadult_protestant" },
  { age_group: "adult", doctrine: "non_denominational", key: "adult_nondenominational" },
  { age_group: "adult", doctrine: "catholic", key: "adult_catholic" },
  { age_group: "adult", doctrine: "protestant", key: "adult_protestant" },
  { age_group: "elderly", doctrine: "non_denominational", key: "elderly_nondenominational" },
  { age_group: "elderly", doctrine: "catholic", key: "elderly_catholic" },
  { age_group: "elderly", doctrine: "protestant", key: "elderly_protestant" },
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const DEEPSEEK_API_KEY = Deno.env.get('DEEPSEEK_API_KEY');
    if (!DEEPSEEK_API_KEY) {
      throw new Error('DEEPSEEK_API_KEY is not configured');
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { action, content, source_document, section_title, chunk_order } = await req.json();

    if (action === 'refine') {
      // Step 1: Refine the original content for clarity
      console.log('Refining content:', section_title || 'Untitled section');
      
      const refineResponse = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: `You are a Christian content editor. Your task is to refine and clarify the following text while:
1. Keeping ALL core meaning and theological terms intact
2. Improving readability and flow
3. Fixing any grammatical issues
4. Maintaining the original structure and sections
5. Preserving all Bible references and quotes exactly

Do NOT add new content or interpretations. Simply clarify and refine what is there.`
            },
            {
              role: 'user',
              content: `Please refine this content:\n\n${content}`
            }
          ],
          max_tokens: 8000,
          temperature: 0.3,
        }),
      });

      if (!refineResponse.ok) {
        const error = await refineResponse.text();
        console.error('DeepSeek refine error:', error);
        throw new Error('Failed to refine content');
      }

      const refineData = await refineResponse.json();
      const refinedContent = refineData.choices?.[0]?.message?.content || content;

      // Store the refined base content
      const { data: baseRecord, error: insertError } = await supabase
        .from('content_library')
        .insert({
          source_document,
          section_title,
          original_content: content,
          refined_content: refinedContent,
          demographic_key: 'base',
          chunk_order: chunk_order || 0,
          processing_status: 'refined'
        })
        .select()
        .single();

      if (insertError) {
        console.error('Insert error:', insertError);
        throw new Error('Failed to store refined content');
      }

      console.log('Stored refined base content:', baseRecord.id);

      return new Response(JSON.stringify({ 
        success: true, 
        baseId: baseRecord.id,
        message: 'Content refined and stored. Ready for demographic tailoring.'
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'tailor') {
      // Step 2: Create demographic-tailored versions
      const { base_content_id } = await req.json();
      
      // Fetch the base refined content
      const { data: baseContent, error: fetchError } = await supabase
        .from('content_library')
        .select('*')
        .eq('id', base_content_id)
        .single();

      if (fetchError || !baseContent) {
        throw new Error('Base content not found');
      }

      console.log('Tailoring content for demographics:', baseContent.section_title);

      const tailoredVersions = [];

      for (const demographic of DEMOGRAPHICS) {
        console.log(`Creating version for: ${demographic.key}`);

        const tailorResponse = await fetch('https://api.deepseek.com/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
              {
                role: 'system',
                content: `You are a Christian content adapter. Adjust the following text for a ${demographic.age_group.replace('_', ' ')} audience from a ${demographic.doctrine.replace('_', ' ')} background.

Guidelines:
- Keep ALL theological content and Bible references intact
- Adjust language complexity for the age group
- Use culturally appropriate examples for the demographic
- Maintain reverence and respect in tone
- Do NOT change core doctrinal statements
- For teens: use more relatable examples, simpler vocabulary
- For elderly: use traditional phrasing, familiar hymn references when appropriate
- For Catholic audiences: acknowledge tradition and sacraments where relevant
- For Protestant audiences: emphasize scripture and personal relationship with Christ`
              },
              {
                role: 'user',
                content: `Please adapt this content for ${demographic.age_group.replace('_', ' ')} ${demographic.doctrine.replace('_', '-')} readers:\n\n${baseContent.refined_content}`
              }
            ],
            max_tokens: 8000,
            temperature: 0.4,
          }),
        });

        if (tailorResponse.ok) {
          const tailorData = await tailorResponse.json();
          const tailoredContent = tailorData.choices?.[0]?.message?.content;

          if (tailoredContent) {
            const { error: tailorInsertError } = await supabase
              .from('content_library')
              .insert({
                source_document: baseContent.source_document,
                section_title: baseContent.section_title,
                original_content: baseContent.original_content,
                refined_content: tailoredContent,
                demographic_key: demographic.key,
                demographic_age_group: demographic.age_group,
                demographic_doctrine: demographic.doctrine,
                chunk_order: baseContent.chunk_order,
                processing_status: 'tailored'
              });

            if (!tailorInsertError) {
              tailoredVersions.push(demographic.key);
            }
          }
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      return new Response(JSON.stringify({ 
        success: true, 
        tailoredVersions,
        message: `Created ${tailoredVersions.length} demographic versions`
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'get_content') {
      // Retrieve content for a specific demographic
      const { demographic_key, section_title } = await req.json();

      const query = supabase
        .from('content_library')
        .select('*')
        .eq('processing_status', 'tailored');

      if (demographic_key) {
        query.eq('demographic_key', demographic_key);
      }
      if (section_title) {
        query.ilike('section_title', `%${section_title}%`);
      }

      const { data, error } = await query.order('chunk_order', { ascending: true });

      if (error) {
        throw new Error('Failed to fetch content');
      }

      return new Response(JSON.stringify({ 
        success: true, 
        content: data 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in process-content function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});