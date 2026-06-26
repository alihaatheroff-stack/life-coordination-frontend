import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface UserProfile {
  user_id: string;
  doctrine?: string;
  denomination?: string;
  maturity_level?: number;
  age_group?: string;
  marital_status?: string;
  current_state?: string;
  spiritual_background?: string;
  interests: string[];
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { blockedIds = [], devMode = false, devUserId = null } = await req.json();
    
    let userId: string;

    // Handle dev mode - skip auth and use provided user ID
    if (devMode && devUserId) {
      console.log('[smart-match] Dev mode active, using provided user context');
      // In dev mode, just return a random available user
      const { data: availableProfiles } = await supabase
        .from('user_profiles_extended')
        .select('user_id')
        .limit(5);

      if (!availableProfiles || availableProfiles.length === 0) {
        return new Response(JSON.stringify({ 
          match: null, 
          reason: 'No users available',
          matchedBy: 'dev-mode'
        }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const randomMatch = availableProfiles[Math.floor(Math.random() * availableProfiles.length)];
      return new Response(JSON.stringify({
        match: randomMatch.user_id,
        score: 50,
        reasons: ['Dev mode - random match'],
        sharedInterests: [],
        matchedBy: 'dev-mode',
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get authenticated user from request
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    userId = user.id;

    // Get current user's profile and interests
    const { data: currentUserProfile } = await supabase
      .from('user_profiles_extended')
      .select('doctrine, denomination, maturity_level, age_group, marital_status, current_state, spiritual_background')
      .eq('user_id', user.id)
      .single();

    const { data: currentUserInterests } = await supabase
      .from('user_interests')
      .select('interests(name, category)')
      .eq('user_id', user.id);

    const currentInterests = currentUserInterests?.map((ui: any) => ui.interests?.name).filter(Boolean) || [];

    // Get all available users (excluding current user and blocked users)
    const { data: availableProfiles } = await supabase
      .from('user_profiles_extended')
      .select('user_id, doctrine, denomination, maturity_level, age_group, marital_status, current_state, spiritual_background')
      .neq('user_id', user.id)
      .not('user_id', 'in', `(${blockedIds.length > 0 ? blockedIds.join(',') : 'null'})`);

    if (!availableProfiles || availableProfiles.length === 0) {
      return new Response(JSON.stringify({ 
        match: null, 
        reason: 'No users available' 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get interests for all available users
    const availableUserIds = availableProfiles.map(p => p.user_id);
    const { data: allUserInterests } = await supabase
      .from('user_interests')
      .select('user_id, interests(name, category)')
      .in('user_id', availableUserIds);

    // Build user profiles with interests
    const userProfiles: UserProfile[] = availableProfiles.map(profile => {
      const interests = allUserInterests
        ?.filter((ui: any) => ui.user_id === profile.user_id)
        .map((ui: any) => ui.interests?.name)
        .filter(Boolean) || [];

      return {
        ...profile,
        interests,
      };
    });

    // Calculate compatibility scores
    const scoredUsers = userProfiles.map(candidate => {
      let score = 0;
      const reasons: string[] = [];

      // Doctrine match (high priority)
      if (currentUserProfile?.doctrine && candidate.doctrine === currentUserProfile.doctrine) {
        score += 30;
        reasons.push('Same doctrine');
      }

      // Denomination match
      if (currentUserProfile?.denomination && candidate.denomination === currentUserProfile.denomination) {
        score += 20;
        reasons.push('Same denomination');
      }

      // Maturity level similarity (within 2 levels)
      if (currentUserProfile?.maturity_level && candidate.maturity_level) {
        const diff = Math.abs(currentUserProfile.maturity_level - candidate.maturity_level);
        if (diff <= 2) {
          score += 15;
          reasons.push('Similar maturity level');
        }
      }

      // Age group match
      if (currentUserProfile?.age_group && candidate.age_group === currentUserProfile.age_group) {
        score += 10;
        reasons.push('Same age group');
      }

      // Shared interests
      const sharedInterests = currentInterests.filter((i: string) => candidate.interests.includes(i));
      if (sharedInterests.length > 0) {
        score += sharedInterests.length * 10;
        reasons.push(`${sharedInterests.length} shared interest(s)`);
      }

      // Current life state match (thriving/persevering/challenged)
      if (currentUserProfile?.current_state && candidate.current_state === currentUserProfile.current_state) {
        score += 10;
        reasons.push('Similar life journey');
      }

      // Spiritual background compatibility
      if (currentUserProfile?.spiritual_background && candidate.spiritual_background === currentUserProfile.spiritual_background) {
        score += 5;
        reasons.push('Same spiritual background');
      }

      return {
        user_id: candidate.user_id,
        score,
        reasons,
        sharedInterests,
      };
    });

    // Sort by score (highest first) and pick the best match
    scoredUsers.sort((a, b) => b.score - a.score);

    // Use DeepSeek to enhance matching if API key is available
    const DEEPSEEK_API_KEY = Deno.env.get('DEEPSEEK_API_KEY');
    
    if (DEEPSEEK_API_KEY && scoredUsers.length > 1) {
      try {
        // Get top 5 candidates for AI analysis
        const topCandidates = scoredUsers.slice(0, 5);
        
        const prompt = `You are a faith-centered matchmaking assistant. Given the current user's profile and top 5 potential matches, select the BEST match for a meaningful conversation.

Current User:
- Doctrine: ${currentUserProfile?.doctrine || 'Not specified'}
- Denomination: ${currentUserProfile?.denomination || 'Not specified'}
- Maturity Level: ${currentUserProfile?.maturity_level || 'Not specified'}/10
- Age Group: ${currentUserProfile?.age_group || 'Not specified'}
- Life State: ${currentUserProfile?.current_state || 'Not specified'}
- Interests: ${currentInterests.join(', ') || 'None specified'}

Top Candidates (with compatibility scores):
${topCandidates.map((c, i) => `${i + 1}. User ${c.user_id.slice(0, 8)}: Score ${c.score}, Reasons: ${c.reasons.join(', ')}`).join('\n')}

Consider spiritual compatibility, shared growth potential, and likelihood of a meaningful faith-centered conversation.

Respond with ONLY the number (1-5) of the best match. No explanation needed.`;

        const response = await fetch('https://api.deepseek.com/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.3,
            max_tokens: 10,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const aiChoice = parseInt(data.choices?.[0]?.message?.content?.trim()) - 1;
          
          if (aiChoice >= 0 && aiChoice < topCandidates.length) {
            const aiMatch = topCandidates[aiChoice];
            console.log('[smart-match] AI selected match:', aiMatch.user_id);
            
            return new Response(JSON.stringify({
              match: aiMatch.user_id,
              score: aiMatch.score,
              reasons: aiMatch.reasons,
              sharedInterests: aiMatch.sharedInterests,
              matchedBy: 'ai',
            }), {
              headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            });
          }
        }
      } catch (aiError) {
        console.error('[smart-match] AI enhancement failed, using score-based match:', aiError);
      }
    }

    // Fall back to highest scoring match
    const bestMatch = scoredUsers[0];
    
    return new Response(JSON.stringify({
      match: bestMatch.user_id,
      score: bestMatch.score,
      reasons: bestMatch.reasons,
      sharedInterests: bestMatch.sharedInterests,
      matchedBy: 'algorithm',
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('[smart-match] Error:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
