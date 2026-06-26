import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'end it all', 'want to die', 'no reason to live',
  'better off dead', 'harm myself', 'self harm', 'cutting myself'
];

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

    const { text, contentType, contentId } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Get Supabase client with user auth
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: { headers: { Authorization: authHeader } }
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

    // Check if user has Listen-In enabled
    const { data: settings } = await supabaseClient
      .from('listen_in_settings')
      .select('enabled, analyze_messages, analyze_posts, analyze_comments, receive_check_ins, last_intervention_at, intervention_frequency_hours')
      .eq('user_id', userId)
      .maybeSingle();

    // If not enabled or wrong content type, skip analysis
    if (!settings?.enabled) {
      return new Response(JSON.stringify({ analyzed: false, reason: 'not_enabled' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (
      (contentType === 'message' && !settings.analyze_messages) ||
      (contentType === 'post' && !settings.analyze_posts) ||
      (contentType === 'comment' && !settings.analyze_comments)
    ) {
      return new Response(JSON.stringify({ analyzed: false, reason: 'content_type_disabled' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check for crisis keywords first (fast check)
    const textLower = text.toLowerCase();
    const isCrisis = CRISIS_KEYWORDS.some(keyword => textLower.includes(keyword));

    // Use AI to analyze emotional tone
    const analysisPrompt = `Analyze the emotional tone of this text. Respond in JSON format only.

Text: "${text}"

Required JSON format:
{
  "emotion": "joy|sadness|anger|fear|anxiety|hope|despair|neutral",
  "severity": "neutral|mild|moderate|high|crisis",
  "confidence": 0.85,
  "summary": "Brief analysis of the emotional state",
  "requiresIntervention": true/false,
  "suggestedResponse": "A gentle, supportive message to send if intervention is needed"
}

Guidelines:
- severity "crisis" should ONLY be for immediate danger/self-harm
- severity "high" for strong distress, despair, or severe struggles
- severity "moderate" for clear emotional difficulty
- severity "mild" for slight negative emotions
- requiresIntervention true if the person seems to need support
- suggestedResponse should be warm, non-judgmental, and faith-based`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'You are an emotional intelligence analyzer for a faith-based support platform. Analyze text objectively and compassionately.' },
          { role: 'user', content: analysisPrompt }
        ],
      }),
    });

    if (!response.ok) {
      throw new Error('AI analysis failed');
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    // Extract JSON from response
    let analysis;
    try {
      // Try to parse as JSON directly
      analysis = JSON.parse(aiResponse);
    } catch {
      // If wrapped in markdown, extract JSON
      const jsonMatch = aiResponse.match(/```json\n([\s\S]*?)\n```/) || aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[1] || jsonMatch[0]);
      } else {
        throw new Error('Could not parse AI response');
      }
    }

    // Override severity if crisis keywords detected
    if (isCrisis && analysis.severity !== 'crisis') {
      analysis.severity = 'crisis';
      analysis.requiresIntervention = true;
    }

    // Create emotional event record
    const { data: event, error: eventError } = await supabaseClient
      .from('emotional_events')
      .insert({
        user_id: userId,
        content_type: contentType,
        content_id: contentId,
        content_preview: text.substring(0, 200),
        detected_emotion: analysis.emotion,
        severity: analysis.severity,
        confidence_score: analysis.confidence,
        analysis_summary: analysis.summary,
        requires_intervention: analysis.requiresIntervention
      })
      .select()
      .single();

    if (eventError) {
      console.error('Error creating emotional event:', eventError);
    }

    // Handle crisis situation
    if (analysis.severity === 'crisis') {
      const { error: crisisError } = await supabaseClient
        .from('crisis_events')
        .insert({
          user_id: userId,
          emotional_event_id: event?.id,
          content_preview: text.substring(0, 500),
          detected_keywords: CRISIS_KEYWORDS.filter(kw => textLower.includes(kw))
        });

      if (crisisError) {
        console.error('Error creating crisis event:', crisisError);
      }

      // In a real system, this would trigger moderator notification
      console.log('CRISIS DETECTED - User:', userId, 'Event:', event?.id);
    }

    // Check intervention cooldown
    const shouldSendIntervention = analysis.requiresIntervention && 
      (!settings.last_intervention_at || 
       new Date().getTime() - new Date(settings.last_intervention_at).getTime() > 
       (settings.intervention_frequency_hours * 60 * 60 * 1000));

    if (shouldSendIntervention && event) {
      // Update last intervention time
      await supabaseClient
        .from('listen_in_settings')
        .update({ last_intervention_at: new Date().toISOString() })
        .eq('user_id', userId);
    }

    return new Response(JSON.stringify({
      analyzed: true,
      emotion: analysis.emotion,
      severity: analysis.severity,
      requiresIntervention: analysis.requiresIntervention,
      shouldSendIntervention,
      suggestedResponse: shouldSendIntervention ? analysis.suggestedResponse : null,
      eventId: event?.id
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in analyze-emotional-tone:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Unknown error',
      analyzed: false 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});