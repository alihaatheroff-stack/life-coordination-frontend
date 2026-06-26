import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      authHeader ? { global: { headers: { Authorization: authHeader } } } : {}
    );

    // Try to get current user (may be null for dev mode or anonymous)
    let user = null;
    if (authHeader && !authHeader.includes('dev-mode-token')) {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      user = authUser;
    }

    // For dev mode or unauthenticated users, return a default feed
    const isDevMode = authHeader?.includes('dev-mode-token') || !user;
    
    console.log('Fetching feed, dev mode:', isDevMode, 'user:', user?.id || 'anonymous');

    let profile = null;
    let extendedProfile = null;
    let joinedGroups: any[] = [];
    let joinedForums: any[] = [];
    let userInterests: any[] = [];

    if (user) {
      const [profileResult, extendedResult, groupsResult, forumsResult, interestsResult] = await Promise.all([
        supabase.from('profiles').select('*').eq('user_id', user.id).single(),
        supabase.from('user_profiles_extended').select('*').eq('user_id', user.id).single(),
        supabase.from('group_members').select('group_id, groups(name, category)').eq('user_id', user.id),
        supabase.from('forum_members').select('forum_id, forums(name, category)').eq('user_id', user.id),
        supabase.from('user_interests').select('interest_id, interests(name, category)').eq('user_id', user.id),
      ]);

      profile = profileResult.data;
      extendedProfile = extendedResult.data;
      joinedGroups = groupsResult.data || [];
      joinedForums = forumsResult.data || [];
      userInterests = interestsResult.data || [];
    }

    // Build user context for AI
    const userContext = {
      doctrine: extendedProfile?.doctrine || 'general',
      maturityLevel: extendedProfile?.doctrinal_maturity_level || 5,
      lifeState: extendedProfile?.current_life_state || 'neutral',
      spiritualBackground: extendedProfile?.spiritual_background || 'christian',
      ageGroup: extendedProfile?.age_group || 'adult',
      wlbRatings: {
        faith: extendedProfile?.wlb_faith || 5,
        self: extendedProfile?.wlb_self || 5,
        career: extendedProfile?.wlb_career || 5,
        family: extendedProfile?.wlb_family || 5,
      },
      groups: joinedGroups.map((g: any) => g.groups?.name).filter(Boolean),
      forums: joinedForums.map((f: any) => f.forums?.name).filter(Boolean),
      interests: userInterests.map((i: any) => i.interests?.name).filter(Boolean),
    };

    console.log('User context:', JSON.stringify(userContext));

    // Fetch content from multiple sources
    const [postsResult, articlesResult, eventsResult, forumPostsResult, groupPostsResult] = await Promise.all([
      supabase.from('community_posts').select('*, profiles(email, bio)').order('created_at', { ascending: false }).limit(20),
      supabase.from('articles').select('id, title, excerpt, tags, cover_image_url, created_at, user_id').eq('is_published', true).order('created_at', { ascending: false }).limit(10),
      supabase.from('events').select('id, title, description, event_date, location_name, image_url').eq('is_public', true).gte('event_date', new Date().toISOString()).order('event_date', { ascending: true }).limit(5),
      supabase.from('forum_posts').select('id, title, content, created_at, forum_id, forums(name)').is('parent_id', null).order('created_at', { ascending: false }).limit(10),
      joinedGroups.length > 0 
        ? supabase.from('group_posts').select('id, content, created_at, group_id, groups(name)').in('group_id', joinedGroups.map((g: any) => g.group_id)).order('created_at', { ascending: false }).limit(10)
        : Promise.resolve({ data: [] }),
    ]);

    // Use DeepSeek to personalize and rank content
    const deepseekApiKey = Deno.env.get('DEEPSEEK_API_KEY');
    
    const allContent = {
      posts: postsResult.data || [],
      articles: articlesResult.data || [],
      events: eventsResult.data || [],
      forumPosts: forumPostsResult.data || [],
      groupPosts: groupPostsResult.data || [],
    };

    let personalizedFeed = [];
    let aiInsights = null;

    if (deepseekApiKey) {
      try {
        const aiResponse = await fetch('https://api.deepseek.com/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${deepseekApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
              {
                role: 'system',
                content: `You are an AI that personalizes social feeds for a faith-centered platform. Based on user context and available content, you will:
1. Rank content by relevance to the user's spiritual journey, interests, and life state
2. Suggest connections between different content types
3. Provide personalized insights and encouragement

Return a JSON object with:
- "rankedContent": array of { "type": "post"|"article"|"event"|"forum"|"group", "id": string, "relevanceScore": 0-100, "reason": string }
- "dailyInsight": string (personalized spiritual encouragement based on their profile)
- "suggestedTopics": array of strings (3-5 topics they might be interested in)
- "connectionSuggestion": string (why they should engage with community)

Be warm, encouraging, and faith-affirming in your responses.`
              },
              {
                role: 'user',
                content: `User Profile:
${JSON.stringify(userContext, null, 2)}

Available Content:
- ${allContent.posts.length} community posts
- ${allContent.articles.length} articles with topics: ${allContent.articles.map((a: any) => a.tags?.join(', ')).filter(Boolean).join('; ')}
- ${allContent.events.length} upcoming events
- ${allContent.forumPosts.length} forum discussions
- ${allContent.groupPosts.length} posts from their groups

Please personalize their feed experience.`
              }
            ],
            max_tokens: 1500,
          }),
        });

        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          const content = aiData.choices?.[0]?.message?.content;
          
          try {
            // Try to parse JSON from the response
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              aiInsights = JSON.parse(jsonMatch[0]);
              console.log('AI insights generated:', aiInsights);
            }
          } catch (parseError) {
            console.log('Could not parse AI response as JSON, using raw insights');
            aiInsights = { dailyInsight: content, suggestedTopics: [], rankedContent: [] };
          }
        }
      } catch (aiError) {
        console.error('DeepSeek API error:', aiError);
      }
    }

    // Build personalized feed with AI insights or default ordering
    personalizedFeed = [
      ...allContent.posts.map((p: any) => ({ ...p, type: 'post', source: 'community' })),
      ...allContent.articles.map((a: any) => ({ ...a, type: 'article', source: 'articles' })),
      ...allContent.events.map((e: any) => ({ ...e, type: 'event', source: 'events' })),
      ...allContent.forumPosts.map((f: any) => ({ ...f, type: 'forum', source: 'forums' })),
      ...allContent.groupPosts.map((g: any) => ({ ...g, type: 'group', source: 'groups' })),
    ];

    // Sort by created_at as fallback
    personalizedFeed.sort((a: any, b: any) => {
      const dateA = new Date(a.created_at || a.event_date || 0);
      const dateB = new Date(b.created_at || b.event_date || 0);
      return dateB.getTime() - dateA.getTime();
    });

    return new Response(JSON.stringify({
      feed: personalizedFeed.slice(0, 30),
      insights: aiInsights || {
        dailyInsight: "Welcome to your personalized Sphere! Connect with your faith community and grow together.",
        suggestedTopics: ["Prayer", "Bible Study", "Fellowship"],
        connectionSuggestion: "Join a group to connect with like-minded believers.",
      },
      userContext: {
        joinedGroups: joinedGroups.length,
        joinedForums: joinedForums.length,
        interests: userInterests.length,
      },
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in personalize-feed:', error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
