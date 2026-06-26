import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface FeedItem {
  id: string;
  type: 'post' | 'article' | 'event' | 'forum' | 'group';
  source: string;
  title?: string;
  content?: string;
  excerpt?: string;
  description?: string;
  created_at?: string;
  event_date?: string;
  cover_image_url?: string;
  image_url?: string;
  location_name?: string;
  tags?: string[];
  profiles?: { display_name?: string; avatar_url?: string };
  forums?: { name: string };
  groups?: { name: string };
  is_anonymous?: boolean;
}

interface AIInsights {
  dailyInsight: string;
  suggestedTopics: string[];
  connectionSuggestion: string;
  rankedContent?: Array<{
    type: string;
    id: string;
    relevanceScore: number;
    reason: string;
  }>;
}

interface UserContext {
  joinedGroups: number;
  joinedForums: number;
  interests: number;
}

interface PersonalizedFeedResult {
  feed: FeedItem[];
  insights: AIInsights;
  userContext: UserContext;
}

export function usePersonalizedFeed(userId: string | null) {
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [insights, setInsights] = useState<AIInsights | null>(null);
  const [userContext, setUserContext] = useState<UserContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchPersonalizedFeed = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data, error: fnError } = await supabase.functions.invoke<PersonalizedFeedResult>('personalize-feed');

        if (fnError) {
          console.error('Error fetching personalized feed:', fnError);
          setError(fnError.message);
          // Fallback to basic posts
          await loadFallbackFeed();
          return;
        }

        if (data) {
          setFeed(data.feed || []);
          setInsights(data.insights || null);
          setUserContext(data.userContext || null);
        }
      } catch (err) {
        console.error('Error in usePersonalizedFeed:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        await loadFallbackFeed();
      } finally {
        setLoading(false);
      }
    };

    const loadFallbackFeed = async () => {
      const { data } = await supabase
        .from('community_posts')
        .select('*, profiles(display_name, avatar_url)')
        .order('created_at', { ascending: false })
        .limit(20);

      if (data) {
        setFeed(data.map((post: any) => ({ ...post, type: 'post', source: 'community' })));
      }
      setInsights({
        dailyInsight: "Welcome to Sphere! Connect with your faith community.",
        suggestedTopics: ["Prayer", "Fellowship", "Bible Study"],
        connectionSuggestion: "Join groups to connect with believers.",
      });
    };

    fetchPersonalizedFeed();
  }, [userId]);

  const refreshFeed = async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      const { data } = await supabase.functions.invoke<PersonalizedFeedResult>('personalize-feed');
      if (data) {
        setFeed(data.feed || []);
        setInsights(data.insights || null);
        setUserContext(data.userContext || null);
      }
    } catch (err) {
      console.error('Error refreshing feed:', err);
    } finally {
      setLoading(false);
    }
  };

  return { feed, insights, userContext, loading, error, refreshFeed };
}
