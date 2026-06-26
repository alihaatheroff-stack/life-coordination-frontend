import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// CONFIG: Toggle between MOCK and LIVE mode
const MOCK_MODE = Deno.env.get('AD_MOCK_MODE') !== 'false'; // Default to mock until Revive is deployed
const REVIVE_API_URL = Deno.env.get('REVIVE_API_URL') || '';
const REVIVE_TIMEOUT_MS = 3000; // 3 second timeout for Revive API calls

interface AdRequest {
  zoneId: string;
  placement: 'newsfeed' | 'article' | 'video' | 'marketplace' | 'sidebar' | 'all';
  context?: {
    pageUrl?: string;
    category?: string;
    tags?: string[];
  };
  userDemographics?: {
    ageRange?: string;
    interests?: string[];
    userType?: string;
  };
  userLocation?: {
    country?: string;
    region?: string;
  };
  userId?: string;
  sessionId?: string;
}

interface AdData {
  bannerId: string;
  campaignId: string;
  imageUrl: string;
  headline: string;
  description: string;
  targetUrl: string;
  zoneId: string;
  placement: string;
  html?: string;
  width?: number;
  height?: number;
}

// Frequency capping: Check if user has seen this ad recently
async function checkFrequencyCap(
  supabase: any,
  userId: string | undefined,
  sessionId: string | undefined,
  bannerId: string
): Promise<boolean> {
  if (!userId && !sessionId) return true; // Allow if no tracking data

  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('ad_views')
    .select('id')
    .eq('banner_id', bannerId)
    .or(`user_id.eq.${userId},session_id.eq.${sessionId}`)
    .gte('viewed_at', oneDayAgo)
    .limit(1);

  if (error) {
    console.error('Frequency cap check error:', error);
    return true; // Allow on error
  }

  return !data || data.length === 0; // Allow if not seen in last 24h
}

// Fetch ad from Revive Adserver with timeout and fallback
async function fetchFromRevive(request: AdRequest): Promise<AdData | null> {
  if (!REVIVE_API_URL) {
    console.log('Revive API URL not configured');
    return null;
  }

  try {
    // Build Revive API request
    const params = new URLSearchParams({
      zoneid: request.zoneId,
      source: request.placement,
      loc: request.userLocation?.country || '',
      withtext: 'true',
      context: request.context?.pageUrl || '',
    });

    // Add timeout to Revive API call
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REVIVE_TIMEOUT_MS);

    const response = await fetch(`${REVIVE_API_URL}/www/delivery/avw.php?${params}`, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Revive API returned ${response.status}`);
    }

    const data = await response.json();

    // Handle empty ad response from Revive
    if (!data || !data.bannerid) {
      console.log('Revive returned no ad for zone:', request.zoneId);
      return null;
    }

    return {
      bannerId: data.bannerid,
      campaignId: data.campaignid || data.bannerid,
      imageUrl: data.imageurl || '',
      headline: data.alt || 'Sponsored',
      description: data.description || '',
      targetUrl: data.destination || data.url || '#',
      html: data.html || '',
      width: data.width || 300,
      height: data.height || 250,
      zoneId: request.zoneId,
      placement: request.placement,
    };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        console.error('Revive API timeout');
      } else {
        console.error('Revive API error:', error.message);
      }
    }
    return null; // Return null to trigger fallback
  }
}

// Fetch ad from database (mock mode or fallback)
async function fetchFromDatabase(supabase: any, request: AdRequest): Promise<AdData | null> {
  try {
    let query = supabase
      .from('ad_campaigns')
      .select('*')
      .eq('status', 'active')
      .lte('start_date', new Date().toISOString())
      .or(`end_date.is.null,end_date.gte.${new Date().toISOString()}`);

    // Filter by platform section
    if (request.placement !== 'all') {
      query = query.or(`platform_sections.cs.{${request.placement}},platform_sections.cs.{all}`);
    }

    // Add demographic filters if provided
    if (request.userDemographics) {
      // Could add more sophisticated demographic matching here
    }

    const { data: campaigns, error } = await query.limit(5);

    if (error) {
      console.error('Database query error:', error);
      return null;
    }

    if (!campaigns || campaigns.length === 0) {
      return null;
    }

    // Simple rotation: pick random ad from available campaigns
    const campaign = campaigns[Math.floor(Math.random() * campaigns.length)];

    return {
      bannerId: campaign.id,
      campaignId: campaign.id,
      imageUrl: campaign.image_url || "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800",
      headline: campaign.headline,
      description: campaign.description || '',
      targetUrl: campaign.target_url,
      zoneId: request.zoneId,
      placement: request.placement,
      html: `<div class="sponsored-content">
        <img src="${campaign.image_url}" alt="${campaign.headline}" />
        <h3>${campaign.headline}</h3>
        <p>${campaign.description}</p>
      </div>`,
    };
  } catch (error) {
    console.error('Database fetch error:', error);
    return null;
  }
}

// Get default fallback ad
function getFallbackAd(request: AdRequest): AdData {
  return {
    bannerId: `fallback-${Date.now()}`,
    campaignId: 'fallback',
    imageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800",
    headline: "Discover Your Purpose",
    description: "Join our community of believers",
    targetUrl: "/auth",
    zoneId: request.zoneId,
    placement: request.placement,
    html: '<div class="sponsored-content">Sponsored Content</div>',
  };
}

// Track impression
async function trackImpression(
  supabase: any,
  ad: AdData,
  request: AdRequest,
  source: 'revive' | 'database' | 'fallback'
): Promise<void> {
  try {
    await supabase.from('ad_impressions').insert({
      zone_id: ad.zoneId,
      banner_id: ad.bannerId,
      campaign_id: ad.campaignId,
      placement: ad.placement,
      context: {
        ...request.context,
        source,
        userId: request.userId,
        sessionId: request.sessionId,
      },
      location: request.userLocation || {},
    });
  } catch (error) {
    console.error('Failed to track impression:', error);
    // Don't fail the request if tracking fails
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const request: AdRequest = await req.json();
    const { zoneId, placement, userId, sessionId } = request;

    console.log('Ad request:', { zoneId, placement, mode: MOCK_MODE ? 'MOCK' : 'LIVE' });

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    let adData: AdData | null = null;
    let source: 'revive' | 'database' | 'fallback' = 'fallback';

    // Try Revive first if not in mock mode
    if (!MOCK_MODE && REVIVE_API_URL) {
      adData = await fetchFromRevive(request);
      if (adData) {
        source = 'revive';
        console.log('✓ Served from Revive Adserver');
      } else {
        console.log('⚠ Revive unavailable, falling back to database');
      }
    }

    // Fallback to database if Revive failed or in mock mode
    if (!adData) {
      adData = await fetchFromDatabase(supabase, request);
      if (adData) {
        source = 'database';
        console.log('✓ Served from database');
      }
    }

    // Final fallback to default ad
    if (!adData) {
      adData = getFallbackAd(request);
      console.log('✓ Served fallback ad');
    }

    // Check frequency capping
    const allowedByFrequencyCap = await checkFrequencyCap(
      supabase,
      userId,
      sessionId,
      adData.bannerId
    );

    if (!allowedByFrequencyCap) {
      console.log('⊘ Ad blocked by frequency cap, fetching alternative');
      // Try to get a different ad
      adData = await fetchFromDatabase(supabase, request) || getFallbackAd(request);
    }

    // Track the impression
    await trackImpression(supabase, adData, request, source);

    // Update campaign metrics if from database (async, don't await)
    if (source === 'database') {
      const { error: metricsError } = await supabase
        .from('ad_campaigns')
        .select('impressions_count')
        .eq('id', adData.campaignId)
        .single();
      
      if (!metricsError) {
        supabase
          .from('ad_campaigns')
          .update({ impressions_count: (supabase as any).sql`impressions_count + 1` })
          .eq('id', adData.campaignId);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        ad: adData,
        metadata: {
          source,
          mode: MOCK_MODE ? 'mock' : 'live',
          timestamp: new Date().toISOString(),
        },
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Ad serving error:', error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        ad: null,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
