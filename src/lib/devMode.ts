// Development mode utilities for bypassing auth during Lovable preview editing
// IMPORTANT: This only works inside Lovable's editor iframe - never visible to production users

// Check if we're INSIDE the Lovable editor (not just on a preview URL)
export const isInsideLovableEditor = (): boolean => {
  try {
    // Check if we're in an iframe (Lovable editor embeds previews in iframes)
    const isInIframe = window.self !== window.top;
    
    // Check for Lovable-specific URL patterns
    const hostname = window.location.hostname;
    const isLovableHost = hostname.includes('lovableproject.com') || 
                          hostname.includes('lovable.app') ||
                          hostname.includes('webcontainer.io');
    
    // Check for localhost (local dev)
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';
    
    // Must be in iframe AND on Lovable host, OR localhost
    return (isInIframe && isLovableHost) || isLocalhost;
  } catch {
    // Cross-origin iframe check might fail - that means we're NOT in editor
    return false;
  }
};

// Legacy alias for backward compatibility
export const isDevEnvironment = isInsideLovableEditor;

// Disable dev mode bypass
export const disableDevMode = () => {
  localStorage.removeItem('dev_mode_bypass');
};

// Mock user for dev mode
export const getDevModeUser = () => ({
  id: 'dev-user-001',
  email: 'developer@jesusnetwork.dev',
  created_at: new Date().toISOString(),
  app_metadata: {},
  user_metadata: { full_name: 'Developer' },
  aud: 'authenticated',
  role: 'authenticated'
});

// Mock session for dev mode
export const getDevModeSession = () => ({
  access_token: 'dev-mode-token',
  token_type: 'bearer',
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  refresh_token: 'dev-mode-refresh',
  user: getDevModeUser()
});
