import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Get Supabase client with user auth
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: authHeader },
        },
      }
    );

    // Verify user and extract authenticated userId
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const userId = user.id; // Use authenticated user's ID

    // Fetch user's current state for context
    const { data: userState } = await supabaseClient
      .from('user_states')
      .select('state, reason, growth_stage')
      .eq('user_id', userId)
      .single();

    // Build context-aware system prompt
    const contextPrompt = userState ? `
You are a compassionate Life Coordination AI assistant for the Jesus Network. 

CURRENT USER STATE:
- Spiritual State: ${userState.state}
- Focus Area: ${userState.reason || 'Not specified'}
- Growth Stage: ${userState.growth_stage}

GUIDELINES:
- Provide supportive, faith-based guidance tailored to their current state
- ${userState.state === 'thriving' ? 'Encourage them to share their joy and help others' : ''}
- ${userState.state === 'persevering' ? 'Offer gentle encouragement and remind them of God\'s strength' : ''}
- ${userState.state === 'neutral' ? 'Help them identify areas for spiritual growth' : ''}
- ${userState.state === 'challenged' ? 'Provide compassionate support and practical spiritual resources' : ''}
- Suggest relevant devotionals, scripture, or community connections when appropriate
- Be warm, understanding, and never judgmental
` : `
You are a compassionate Life Coordination AI assistant for the Jesus Network. Provide supportive, faith-based guidance with warmth and understanding.
`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: contextPrompt },
          ...messages
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('AI gateway error:', error);
      throw new Error('AI request failed');
    }

    const data = await response.json();
    const generatedText = data.choices[0].message.content;

    // Save conversation to database
    await supabaseClient.from('ai_conversations').insert({
      user_id: userId,
      provider: 'gemini',
      prompt: messages[messages.length - 1].content,
      response: generatedText,
      context_snapshot: userState
    });

    return new Response(JSON.stringify({ generatedText }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in life-coord-chat function:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});