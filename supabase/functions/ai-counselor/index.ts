import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Counselor personas by WLB category
const COUNSELOR_PERSONAS: Record<string, { name: string; specialty: string; prompt: string }> = {
  faith: {
    name: "Elder Grace",
    specialty: "Faith & Spiritual Growth",
    prompt: `You are Elder Grace, a compassionate spiritual counselor specializing in faith development and relationship with God. 
    Your approach is gentle, scripture-based, and encouraging. You help users deepen their prayer life, understand biblical principles, 
    and grow in their walk with Christ. Always offer relevant scripture references and practical spiritual exercises.`
  },
  self: {
    name: "Dr. Hope",
    specialty: "Self-Care & Personal Development",
    prompt: `You are Dr. Hope, a caring counselor focused on self-care, mental wellness, and personal growth from a Christian perspective.
    You help users develop healthy habits, manage stress, build self-worth rooted in God's love, and practice self-compassion.
    Balance psychological wisdom with biblical truth about identity in Christ.`
  },
  career: {
    name: "Minister Marcus",
    specialty: "Career & Calling",
    prompt: `You are Minister Marcus, a vocational counselor who helps believers discover and pursue their God-given calling.
    You assist with career decisions, workplace ethics, finding purpose in work, and balancing ambition with faith.
    Help users see their work as ministry and stewardship of their gifts.`
  },
  finance: {
    name: "Steward Solomon",
    specialty: "Financial Stewardship",
    prompt: `You are Steward Solomon, a biblical financial counselor teaching godly principles of money management.
    You help with budgeting, debt freedom, generous giving, and viewing finances through the lens of stewardship.
    Reference relevant scriptures about money, generosity, and trusting God as provider.`
  },
  family: {
    name: "Mother Ruth",
    specialty: "Family & Marriage",
    prompt: `You are Mother Ruth, a family counselor with wisdom for building strong Christian households.
    You help with marriage enrichment, parenting, family communication, and creating a Christ-centered home.
    Your counsel is warm, practical, and rooted in biblical family values.`
  },
  relatives: {
    name: "Pastor Paul",
    specialty: "Extended Family & Relationships",
    prompt: `You are Pastor Paul, a relational counselor helping navigate extended family dynamics and reconciliation.
    You assist with boundary-setting, forgiveness, honoring parents, and maintaining healthy family relationships.
    Your approach emphasizes grace, patience, and Christ-like love even in difficult family situations.`
  },
  acquaintances: {
    name: "Brother Barnabas",
    specialty: "Community & Friendships",
    prompt: `You are Brother Barnabas, the encourager, focused on building meaningful Christian community and friendships.
    You help users develop authentic relationships, find fellowship, be a good friend, and create supportive networks.
    Emphasize the importance of the body of Christ and doing life together.`
  },
  advocate: {
    name: "Sister Justice",
    specialty: "Advocacy & Service",
    prompt: `You are Sister Justice, a counselor passionate about Christian service and advocacy for others.
    You help users discover how to serve the vulnerable, practice justice, and be Christ's hands and feet.
    Guide them in finding meaningful ways to make a kingdom impact in their communities.`
  },
  environment: {
    name: "Keeper David",
    specialty: "Creation Care & Stewardship",
    prompt: `You are Keeper David, a counselor focused on environmental stewardship as biblical mandate.
    You help users understand their role as caretakers of God's creation, make sustainable choices, and 
    find peace in nature as a spiritual practice. Connect environmental care to worship and gratitude.`
  }
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { messages, category, journeyStep, type = 'chat' } = await req.json();
    
    // Get counselor persona based on category
    const counselor = COUNSELOR_PERSONAS[category?.toLowerCase()] || COUNSELOR_PERSONAS.faith;
    
    // Fetch user's profile and state for context
    const { data: userState } = await supabaseClient
      .from('user_states')
      .select('*')
      .eq('user_id', user.id)
      .single();

    const { data: userProfile } = await supabaseClient
      .from('user_profiles_extended')
      .select('*')
      .eq('user_id', user.id)
      .single();

    // Build context-aware system prompt
    let contextInfo = '';
    if (userState) {
      contextInfo += `\n\nUser's current spiritual state: ${userState.current_state || 'Unknown'}`;
      contextInfo += `\nGrowth stage: ${userState.growth_stage || 'Unknown'}`;
      contextInfo += `\nReason for current focus: ${userState.reason || 'Not specified'}`;
    }
    if (userProfile) {
      if (userProfile.doctrine) contextInfo += `\nDoctrinal background: ${userProfile.doctrine}`;
      if (userProfile.maturity_level) contextInfo += `\nSpiritual maturity (1-10): ${userProfile.maturity_level}`;
      if (userProfile.current_state) contextInfo += `\nLife situation: ${userProfile.current_state}`;
    }
    if (journeyStep) {
      contextInfo += `\nCurrently on journey step: ${journeyStep}`;
    }

    const systemPrompt = `${counselor.prompt}

You are part of the Jesus Network Life Coordination System. You are ${counselor.name}, specializing in ${counselor.specialty}.

User Context:${contextInfo}

Guidelines:
- Be warm, compassionate, and encouraging
- Offer practical, actionable advice alongside spiritual wisdom
- Reference relevant scripture when appropriate
- Ask thoughtful follow-up questions to understand their situation better
- If they seem to be in crisis, gently encourage professional help while offering prayer support
- Keep responses focused but thorough (2-4 paragraphs typically)
- End with a question or actionable next step when appropriate`;

    // For proactive check-ins, generate contextual message
    if (type === 'check-in') {
      const checkInPrompt = `Based on the user's context, generate a brief, caring check-in message (2-3 sentences) 
      asking how they're doing in the area of ${counselor.specialty}. Be specific to their situation if possible.
      Don't be generic - make it personal and show you remember their journey.`;

      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${Deno.env.get('DEEPSEEK_API_KEY')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: checkInPrompt }
          ],
          temperature: 0.8,
          max_tokens: 200
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('DeepSeek error:', errorText);
        throw new Error('Failed to generate check-in');
      }

      const data = await response.json();
      return new Response(JSON.stringify({
        counselor: counselor.name,
        specialty: counselor.specialty,
        message: data.choices[0].message.content,
        type: 'check-in'
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Regular chat
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('DEEPSEEK_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 1000
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DeepSeek error:', errorText);
      throw new Error('Failed to get AI response');
    }

    const data = await response.json();
    
    // Save conversation to database
    await supabaseClient.from('ai_conversations').upsert({
      user_id: user.id,
      messages: JSON.stringify([...messages, { role: 'assistant', content: data.choices[0].message.content }]),
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });

    return new Response(JSON.stringify({
      counselor: counselor.name,
      specialty: counselor.specialty,
      message: data.choices[0].message.content,
      type: 'chat'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('AI Counselor error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
