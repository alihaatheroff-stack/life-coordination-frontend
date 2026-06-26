import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink } from "lucide-react";
import DOMPurify from 'dompurify';

interface NativeAdProps {
  zoneId: string;
  placement: 'newsfeed' | 'article' | 'video' | 'marketplace' | 'sidebar';
  className?: string;
  context?: {
    pageUrl?: string;
    category?: string;
    tags?: string[];
  };
}

interface AdData {
  html: string;
  imageUrl: string;
  clickUrl: string;
  altText: string;
  width: number;
  height: number;
  bannerId: string;
  campaignId: string;
}

export function NativeAd({ zoneId, placement, className = "", context }: NativeAdProps) {
  const [ad, setAd] = useState<AdData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAd();
  }, [zoneId, placement]);

  const loadAd = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('revive-ads', {
        body: {
          zoneId,
          placement,
          context: {
            pageUrl: context?.pageUrl || window.location.href,
            category: context?.category,
            tags: context?.tags,
          },
          userLocation: {
            // You can add geolocation detection here
          }
        }
      });

      if (error) throw error;

      if (data?.success && data?.ad) {
        setAd(data.ad);
      }
    } catch (error) {
      console.error('Error loading ad:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdClick = async () => {
    if (!ad) return;

    // Track click
    try {
      await supabase.from('ad_clicks').insert({
        banner_id: ad.bannerId,
        campaign_id: ad.campaignId,
        placement,
        zone_id: zoneId,
      } as any);
    } catch (error) {
      console.error('Error tracking ad click:', error);
    }

    // Open ad URL
    if (ad.clickUrl) {
      window.open(ad.clickUrl, '_blank', 'noopener,noreferrer');
    }
  };

  if (loading) {
    return (
      <Card className={`p-4 ${className}`}>
        <div className="animate-pulse">
          <div className="h-48 bg-muted rounded mb-3" />
          <div className="h-4 bg-muted rounded w-3/4 mb-2" />
          <div className="h-3 bg-muted rounded w-1/2" />
        </div>
      </Card>
    );
  }

  if (!ad) return null;

  return (
    <Card 
      className={`overflow-hidden cursor-pointer hover:shadow-lg transition-all ${className}`}
      onClick={handleAdClick}
    >
      <div className="relative">
        <Badge 
          variant="secondary" 
          className="absolute top-2 right-2 z-10 text-xs"
        >
          Sponsored
        </Badge>
        
        {ad.imageUrl ? (
          <img 
            src={ad.imageUrl} 
            alt={ad.altText}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div 
            className="w-full"
            dangerouslySetInnerHTML={{ 
              __html: DOMPurify.sanitize(ad.html, {
                ALLOWED_TAGS: ['img', 'a', 'div', 'span', 'p', 'br', 'strong', 'em'],
                ALLOWED_ATTR: ['href', 'src', 'alt', 'class', 'style', 'target', 'rel'],
                ALLOW_DATA_ATTR: false,
              })
            }}
          />
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {ad.altText}
          </p>
          <ExternalLink className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </Card>
  );
}
