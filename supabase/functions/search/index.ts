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

    const { query, searchType = 'all' } = await req.json();
    
    if (!query || query.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Query is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Input validation: limit query length to prevent abuse
    if (query.length > 100) {
      return new Response(
        JSON.stringify({ error: 'Query too long (max 100 characters)' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authHeader } }
    });

    // Verify user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const results: any = {
      aiAnswer: null,
      videos: [],
      people: [],
      services: [],
      events: [],
      posts: []
    };

    // Determine if this is a knowledge query (for AI answers)
    const isKnowledgeQuery = isQuestionOrKnowledgeRequest(query);

    // Get AI answer for knowledge queries
    if ((searchType === 'all' || searchType === 'answers') && isKnowledgeQuery) {
      results.aiAnswer = await getAIAnswer(query);
    }

    // Search across platform content
    if (searchType === 'all' || searchType === 'videos') {
      results.videos = await searchVideos(supabase, query);
    }

    if (searchType === 'all' || searchType === 'people') {
      results.people = await searchPeople(supabase, query);
    }

    if (searchType === 'all' || searchType === 'services') {
      results.services = await searchServices(supabase, query);
    }

    if (searchType === 'all' || searchType === 'events') {
      results.events = await searchEvents(supabase, query);
    }

    if (searchType === 'all' || searchType === 'posts') {
      results.posts = await searchPosts(supabase, query);
    }

    return new Response(
      JSON.stringify(results),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Search error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function isQuestionOrKnowledgeRequest(query: string): boolean {
  const lowerQuery = query.toLowerCase();
  
  // Check for question words
  const questionWords = ['what', 'why', 'how', 'when', 'where', 'who', 'which', 'is', 'are', 'can', 'does', 'do'];
  const hasQuestionWord = questionWords.some(word => lowerQuery.startsWith(word + ' '));
  
  // Check for math expressions
  const hasMathExpression = /[\d\+\-\*\/\=\(\)x]/.test(query) && /[\+\-\*\/\=]/.test(query);
  
  // Check for Bible verse references
  const hasBibleReference = /\d+\s*\w+\s*\d+/.test(query) || /john|matthew|mark|luke|genesis|exodus|psalm/i.test(query);
  
  // Check for definition requests
  const isDefinition = /define|meaning of|what is|what are/i.test(query);
  
  return hasQuestionWord || hasMathExpression || hasBibleReference || isDefinition || query.includes('?');
}

async function getAIAnswer(query: string): Promise<string | null> {
  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return null;
    }

    // Determine the type of query and create appropriate system prompt
    let systemPrompt = 'You are a helpful assistant that provides accurate, concise answers.';
    
    if (/[\d\+\-\*\/\=\(\)x]/.test(query) && /[\+\-\*\/\=]/.test(query)) {
      systemPrompt = 'You are a math tutor. Solve the problem step-by-step and show your work clearly.';
    } else if (/john|matthew|mark|luke|genesis|exodus|psalm/i.test(query) || /\d+:\d+/.test(query)) {
      systemPrompt = 'You are a Bible reference assistant. Provide the verse text and brief context.';
    } else if (/define|meaning of|what is|what are/i.test(query)) {
      systemPrompt = 'You are a dictionary assistant. Provide clear, concise definitions.';
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query }
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('AI gateway error:', error);
      return null;
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error getting AI answer:', error);
    return null;
  }
}

// Escape LIKE/ILIKE special characters to prevent pattern injection
function escapeLikePattern(str: string): string {
  return str.replace(/[%_\\]/g, '\\$&');
}

async function searchVideos(supabase: any, query: string) {
  const escapedQuery = escapeLikePattern(query);
  const { data, error } = await supabase
    .from('videos')
    .select('id, title, description, view_count, like_count, published_at')
    .or(`title.ilike.%${escapedQuery}%,description.ilike.%${escapedQuery}%`)
    .eq('status', 'published')
    .order('view_count', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error searching videos:', error);
    return [];
  }

  return data || [];
}

async function searchPeople(supabase: any, query: string) {
  const escapedQuery = escapeLikePattern(query);
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, bio, avatar_url')
    .or(`full_name.ilike.%${escapedQuery}%,bio.ilike.%${escapedQuery}%`)
    .limit(10);

  if (error) {
    console.error('Error searching people:', error);
    return [];
  }

  return data || [];
}

async function searchServices(supabase: any, query: string) {
  const escapedQuery = escapeLikePattern(query);
  const { data, error } = await supabase
    .from('psp_profiles')
    .select('id, title, description, category')
    .or(`title.ilike.%${escapedQuery}%,description.ilike.%${escapedQuery}%,category.ilike.%${escapedQuery}%`)
    .limit(10);

  if (error) {
    console.error('Error searching services:', error);
    return [];
  }

  return data || [];
}

async function searchEvents(supabase: any, query: string) {
  const escapedQuery = escapeLikePattern(query);
  const { data, error } = await supabase
    .from('events')
    .select('id, title, description, location, start_time')
    .or(`title.ilike.%${escapedQuery}%,description.ilike.%${escapedQuery}%,location.ilike.%${escapedQuery}%`)
    .gte('start_time', new Date().toISOString())
    .order('start_time', { ascending: true })
    .limit(10);

  if (error) {
    console.error('Error searching events:', error);
    return [];
  }

  return data || [];
}

async function searchPosts(supabase: any, query: string) {
  const escapedQuery = escapeLikePattern(query);
  const { data, error } = await supabase
    .from('community_posts')
    .select('id, title, content, created_at')
    .or(`title.ilike.%${escapedQuery}%,content.ilike.%${escapedQuery}%`)
    .order('created_at', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error searching posts:', error);
    return [];
  }

  return data || [];
}
