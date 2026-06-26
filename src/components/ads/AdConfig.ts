// Revive Adserver Zone IDs Configuration
// Update these with your actual zone IDs after setting up Revive

export const AD_ZONES = {
  // Social Feed Ads
  NEWSFEED_NATIVE: 'zone-newsfeed-native',
  NEWSFEED_BANNER: 'zone-newsfeed-banner',
  
  // Article Ads
  ARTICLE_TOP_BANNER: 'zone-article-top',
  ARTICLE_BOTTOM_NATIVE: 'zone-article-bottom',
  ARTICLE_SIDEBAR: 'zone-article-sidebar',
  
  // Video Ads
  VIDEO_PREROLL: 'zone-video-preroll',
  VIDEO_BANNER: 'zone-video-banner',
  
  // Marketplace Ads
  MARKETPLACE_SPONSORED: 'zone-marketplace-sponsored',
  MARKETPLACE_SIDEBAR: 'zone-marketplace-sidebar',
  
  // Homepage Ads
  HOMEPAGE_HERO: 'zone-homepage-hero',
  HOMEPAGE_SIDEBAR: 'zone-homepage-sidebar',
} as const;

// Ad frequency settings
export const AD_FREQUENCY = {
  NEWSFEED_EVERY_N_POSTS: 7, // Show ad every 7 posts
  ARTICLE_MIN_LENGTH: 500, // Minimum article length to show ads (characters)
  MAX_ADS_PER_PAGE: 3, // Maximum ads on a single page
  FREQUENCY_CAP_HOURS: 24, // Don't show same ad more than once per 24h
} as const;

// Ad placement priorities (0-100, higher = more important)
export const AD_PRIORITIES = {
  NATIVE: 60,
  BANNER: 30,
  VIDEO: 10,
} as const;

// Categories for contextual targeting
export const AD_CATEGORIES = {
  CAREER: 'career',
  SOCIAL: 'social',
  VIDEO: 'video',
  MARKETPLACE: 'marketplace',
  NEWS: 'news',
  COMMUNITY: 'community',
} as const;
