import { useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface UseAdTrackingProps {
  bannerId?: string;
  campaignId?: string;
  placement: string;
  zoneId: string;
}

export function useAdTracking({ 
  bannerId, 
  campaignId, 
  placement, 
  zoneId 
}: UseAdTrackingProps) {
  const hasTrackedView = useRef(false);

  useEffect(() => {
    if (!bannerId || hasTrackedView.current) return;

    const trackView = async () => {
      try {
        // Use Intersection Observer to track when ad is actually visible
        const observer = new IntersectionObserver(
          async (entries) => {
            const entry = entries[0];
            if (entry.isIntersecting && !hasTrackedView.current) {
              hasTrackedView.current = true;

              // Track viewable impression
              await supabase.from('ad_views').insert({
                banner_id: bannerId,
                campaign_id: campaignId,
                placement,
                zone_id: zoneId,
                viewed_at: new Date().toISOString(),
              } as any);

              observer.disconnect();
            }
          },
          { threshold: 0.5 } // Ad must be 50% visible
        );

        // Find the ad element and observe it
        const adElement = document.querySelector(`[data-banner-id="${bannerId}"]`);
        if (adElement) {
          observer.observe(adElement);
        }

        return () => observer.disconnect();
      } catch (error) {
        console.error('Error tracking ad view:', error);
      }
    };

    trackView();
  }, [bannerId, campaignId, placement, zoneId]);

  const trackClick = async () => {
    if (!bannerId) return;

    try {
      await supabase.from('ad_clicks').insert({
        banner_id: bannerId,
        campaign_id: campaignId,
        placement,
        zone_id: zoneId,
        clicked_at: new Date().toISOString(),
      } as any);
    } catch (error) {
      console.error('Error tracking ad click:', error);
    }
  };

  return { trackClick };
}
