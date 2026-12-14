/**
 * Google Sign-In (Google Identity Services) Configuration for TriviaPulse
 *
 * Replace the placeholder clientId below with your OAuth 2.0 Web Client ID
 * from Google Cloud Console -> APIs & Services -> Credentials.
 */
window.GOOGLE_AUTH_CONFIG = {
  clientId: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
};

window.QuizGoogleConfig = (() => {
  const OVERRIDE_KEY = 'triviapulse_google_client_id_v1';

  function isValidClientId(id) {
    if (typeof id !== 'string') return false;
    const trimmed = id.trim();
    return (
      trimmed.length > 20
      && !trimmed.startsWith('YOUR_')
      && trimmed.endsWith('.apps.googleusercontent.com')
    );
  }

  function getOverrideClientId() {
    try {
      const raw = window.localStorage.getItem(OVERRIDE_KEY);
      return isValidClientId(raw) ? raw.trim() : null;
    } catch {
      return null;
    }
  }

  function getClientId() {
    const override = getOverrideClientId();
    if (override) return override;
    const base = window.GOOGLE_AUTH_CONFIG && window.GOOGLE_AUTH_CONFIG.clientId;
    return isValidClientId(base) ? base.trim() : null;
  }

  function isConfigured() {
    return Boolean(getClientId());
  }

  function saveOverrideClientId(rawId) {
    const trimmed = typeof rawId === 'string' ? rawId.trim() : '';
    if (!isValidClientId(trimmed)) {
      throw new Error('Please enter a valid Google OAuth Client ID ending in .apps.googleusercontent.com.');
    }
    window.localStorage.setItem(OVERRIDE_KEY, trimmed);
    return trimmed;
  }

  function clearOverrideClientId() {
    try {
      window.localStorage.removeItem(OVERRIDE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  return {
    isValidClientId,
    getClientId,
    isConfigured,
    saveOverrideClientId,
    clearOverrideClientId,
  };
})();
