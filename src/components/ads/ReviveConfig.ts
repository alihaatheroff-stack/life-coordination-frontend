// Revive Adserver Configuration Guide
// =====================================

/**
 * DEPLOYMENT MODES
 * ================
 * 
 * 1. MOCK MODE (Current - For Development)
 *    - Serves ads from your Supabase database
 *    - No Revive Adserver instance needed
 *    - Perfect for testing and development
 *    - Set AD_MOCK_MODE=true or leave unset
 * 
 * 2. LIVE MODE (Production with Revive)
 *    - Fetches ads from your Revive Adserver instance
 *    - Falls back to database if Revive is offline
 *    - Requires Revive Adserver deployed and configured
 *    - Set AD_MOCK_MODE=false
 * 
 * 3. HYBRID MODE (Recommended Production)
 *    - Primary: Revive Adserver (for real-time bidding, rotation)
 *    - Fallback: Database ads (for reliability)
 *    - Fallback: Default ads (always available)
 * 
 * 
 * SWITCHING TO LIVE MODE
 * ======================
 * 
 * Step 1: Deploy Revive Adserver
 * - Download from https://www.revive-adserver.com/
 * - Install on your server (e.g., https://ads.yoursite.com)
 * - Create advertisers, campaigns, and banners
 * - Create zones for each placement (newsfeed, articles, videos, etc.)
 * 
 * Step 2: Configure Lovable Cloud Secrets
 * - Add secret: REVIVE_API_URL = https://ads.yoursite.com
 * - Add secret: AD_MOCK_MODE = false
 * 
 * Step 3: Map Your Zones
 * - Update AD_ZONES in AdConfig.ts with your actual Revive zone IDs
 * 
 * Example:
 * export const AD_ZONES = {
 *   NEWSFEED_NATIVE: '12345',  // Your actual Revive zone ID
 *   ARTICLE_TOP_BANNER: '12346',
 *   VIDEO_PREROLL: '12347',
 *   // ... etc
 * }
 * 
 * Step 4: Deploy & Test
 * - Edge function will automatically start using Revive
 * - Database ads serve as automatic fallback
 * - Monitor edge function logs to verify Revive connectivity
 * 
 * 
 * REVIVE API ENDPOINTS
 * ====================
 * 
 * This integration uses Revive's standard delivery endpoints:
 * 
 * - Ad Delivery: /www/delivery/avw.php?zoneid={zoneId}
 * - Impression Tracking: /www/delivery/lg.php
 * - Click Tracking: /www/delivery/ck.php
 * 
 * No API keys required - Revive uses zone IDs for targeting
 * 
 * 
 * FEATURES IMPLEMENTED
 * ====================
 * 
 * ✅ Multi-source ad serving (Revive → Database → Fallback)
 * ✅ Automatic failover if Revive is offline
 * ✅ 3-second timeout for Revive API calls
 * ✅ Frequency capping (24 hour window)
 * ✅ Ad rotation from database campaigns
 * ✅ Demographic targeting support
 * ✅ Geographic targeting support
 * ✅ Impression tracking to Supabase
 * ✅ Campaign metrics updates
 * ✅ Multiple ad formats (native, banner, video)
 * ✅ Contextual targeting (page category, tags)
 * 
 * 
 * MONITORING & DEBUGGING
 * ======================
 * 
 * Check edge function logs to see:
 * - Which source served each ad (Revive/Database/Fallback)
 * - Revive API errors or timeouts
 * - Frequency cap blocks
 * - Performance metrics
 * 
 * Example log output:
 * "✓ Served from Revive Adserver"
 * "⚠ Revive unavailable, falling back to database"
 * "⊘ Ad blocked by frequency cap, fetching alternative"
 * 
 */

export const REVIVE_CONFIG = {
  // Current mode
  MOCK_MODE: true,
  
  // Your Revive Adserver URL (set when deployed)
  REVIVE_URL: 'https://ads.yoursite.com',
  
  // Timeout for Revive API calls (milliseconds)
  TIMEOUT: 3000,
  
  // Frequency cap window (hours)
  FREQUENCY_CAP_HOURS: 24,
  
  // Fallback behavior
  ENABLE_DATABASE_FALLBACK: true,
  ENABLE_DEFAULT_FALLBACK: true,
};

export default REVIVE_CONFIG;
