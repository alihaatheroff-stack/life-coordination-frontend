import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import DOMPurify from 'dompurify';

interface BannerAdProps {
  zoneId: string;
  placement: 'newsfeed' | 'article' | 'video' | 'marketplace' | 'sidebar';
  size?: 'leaderboard' | 'rectangle' | 'skyscraper' | 'mobile';
  className?: string;
}

const AD_SIZES = {
  leaderboard: { width: 728, height: 90 },
  rectangle: { width: 300, height: 250 },
  skyscraper: { width: 160, height: 600 },
  mobile: { width: 320, height: 50 },
};

export function BannerAd({ 
  zoneId, 
  placement, 
  size = 'rectangle',
  className = "" 
}: BannerAdProps) {
  const [adHtml, setAdHtml] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAd();
  }, [zoneId, placement, size]);

  const loadAd = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('revive-ads', {
        body: {
          zoneId,
          placement,
          context: {
            pageUrl: window.location.href,
          }
        }
      });

      if (error) throw error;

      if (data?.success && data?.ad?.html) {
        setAdHtml(data.ad.html);
      }
    } catch (error) {
      console.error('Error loading banner ad:', error);
    } finally {
      setLoading(false);
    }
  };

  const dimensions = AD_SIZES[size];

  if (loading) {
    return (
      <div 
        className={`animate-pulse bg-muted ${className}`}
        style={{ 
          width: dimensions.width, 
          height: dimensions.height,
          maxWidth: '100%',
        }}
      />
    );
  }

  if (!adHtml) return null;

  return (
    <div 
      className={`relative ${className}`}
      style={{ 
        width: dimensions.width, 
        height: dimensions.height,
        maxWidth: '100%',
      }}
    >
      <div className="absolute top-0 right-0 z-10 px-2 py-1 text-xs text-muted-foreground bg-background/80 rounded-bl">
        Ad
      </div>
      <div 
        dangerouslySetInnerHTML={{ 
          __html: DOMPurify.sanitize(adHtml, {
            ALLOWED_TAGS: ['img', 'a', 'div', 'span', 'p', 'br', 'strong', 'em'],
            ALLOWED_ATTR: ['href', 'src', 'alt', 'class', 'style', 'target', 'rel'],
            ALLOW_DATA_ATTR: false,
          })
        }}
        className="w-full h-full"
      />
    </div>
  );
}
