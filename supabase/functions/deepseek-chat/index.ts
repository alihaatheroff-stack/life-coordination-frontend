import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { JESUS_NETWORK_KNOWLEDGE, SYSTEM_PROMPT } from "./knowledge-base.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface KnowledgeChunk {
  id: string;
  title: string;
  content: string;
  category: string;
  relevance: number;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const DEEPSEEK_API_KEY = Deno.env.get('DEEPSEEK_API_KEY');
    if (!DEEPSEEK_API_KEY) {
      throw new Error('DEEPSEEK_API_KEY is not configured');
    }

    const { message, conversationHistory = [] } = await req.json();
    
    if (!message || typeof message !== 'string') {
      return new Response(JSON.stringify({ error: 'Invalid message format' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Initialize Supabase client for RAG search
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Search for relevant knowledge base chunks using RAG
    let ragContext = '';
    let ragChunksUsed = 0;
    
    try {
      const { data: chunks, error } = await supabase
        .rpc('search_knowledge_base', { 
          search_query: message, 
          max_results: 5 
        });

      if (!error && chunks && chunks.length > 0) {
        ragContext = '\n\n--- RELEVANT DOCUMENTATION FROM DATABASE ---\n';
        ragContext += (chunks as KnowledgeChunk[]).map((chunk) => 
          `### ${chunk.title}${chunk.category ? ` [${chunk.category}]` : ''}\n${chunk.content}`
        ).join('\n\n---\n\n');
        ragContext += '\n--- END DATABASE DOCUMENTATION ---\n';
        ragChunksUsed = chunks.length;
        console.log(`RAG: Found ${chunks.length} relevant chunks for: "${message.substring(0, 50)}..."`);
      } else {
        console.log('RAG: No additional chunks found, using base knowledge only');
      }
    } catch (ragError) {
      console.error('RAG search error:', ragError);
      // Continue without RAG context - base knowledge will still be used
    }

    // Combine base knowledge with RAG context
    const fullKnowledge = JESUS_NETWORK_KNOWLEDGE + ragContext;

    console.log('Processing message with Jesus-Network knowledge base');
    console.log('Conversation history length:', conversationHistory.length);
    console.log('RAG chunks included:', ragChunksUsed);

    // Build messages array with system prompt containing full knowledge base
    const messages: Message[] = [
      {
        role: 'system',
        content: `${SYSTEM_PROMPT}\n\n--- KNOWLEDGE BASE ---\n${fullKnowledge}`
      },
      // Include conversation history for context
      ...conversationHistory.map((msg: { role: string; content: string }) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      // Add the current user message
      {
        role: 'user',
        content: message
      }
    ];

    console.log('Total messages being sent:', messages.length);

    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        max_tokens: 4096,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DeepSeek API error:', response.status, errorText);
      return new Response(JSON.stringify({ error: `DeepSeek API error: ${response.status}` }), {
        status: response.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    console.log('DeepSeek response received with knowledge base context');
    
    const reply = data.choices?.[0]?.message?.content || 'No response from DeepSeek';

    return new Response(JSON.stringify({ 
      reply,
      ragChunksUsed 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in deepseek-chat function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
