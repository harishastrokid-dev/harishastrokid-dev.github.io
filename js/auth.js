/**
 * Direct Google Sign-In (Google Identity Services / OAuth 2.0) for TriviaPulse
 */
window.QuizAuth = (() => {
  const USER_KEY = 'triviapulse_google_user_v1';
  const NAMES_KEY = 'triviapulse_google_names_v1';

  let currentUser = null;
  let initializedClientId = null;
  let initPromise = null;
  const listeners = new Set();

  function safeReadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota / privacy mode errors
    }
  }

  function getSavedCustomName(uid) {
    const map = safeReadJson(NAMES_KEY, {});
    return uid && typeof map[uid] === 'string' ? map[uid] : '';
  }

  function saveCustomName(uid, name) {
    if (!uid) return;
    const map = safeReadJson(NAMES_KEY, {});
    map[uid] = name;
    safeWriteJson(NAMES_KEY, map);
  }

  function restoreSession() {
    const saved = safeReadJson(USER_KEY, null);
    if (saved && typeof saved === 'object' && typeof saved.uid === 'string' && saved.uid) {
      const customName = getSavedCustomName(saved.uid) || saved.customName || '';
      currentUser = {
        uid: saved.uid,
        email: saved.email || '',
        displayName: customName || saved.displayName || '',
        photoURL: saved.photoURL || '',
        customName,
      };
    } else {
      currentUser = null;
    }
  }

  function notifyListeners() {
    for (const fn of listeners) {
      try {
        fn(currentUser);
      } catch {
        // Isolate listener errors
      }
    }
  }

  /**
   * Decodes the payload segment of a JWT using UTF-8-safe base64url decoding.
   */
  function decodeJwtPayload(token) {
    if (typeof token !== 'string') {
      throw new Error('Invalid credential token.');
    }
    const parts = token.split('.');
    if (parts.length !== 3 || !parts[1]) {
      throw new Error('Malformed JWT credential.');
    }
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4;
    if (pad) {
      base64 += '='.repeat(4 - pad);
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const jsonStr = new TextDecoder().decode(bytes);
    return JSON.parse(jsonStr);
  }

  function handleCredentialResponse(response) {
    if (!response || !response.credential) return;
    const payload = decodeJwtPayload(response.credential);
    const uid = String(payload.sub || '');
    if (!uid) return;

    const customName = getSavedCustomName(uid);
    const baseName = String(payload.name || '');
    currentUser = {
      uid,
      email: String(payload.email || ''),
      displayName: customName || baseName,
      photoURL: String(payload.picture || ''),
      customName,
    };
    safeWriteJson(USER_KEY, {
      uid: currentUser.uid,
      email: currentUser.email,
      displayName: baseName || currentUser.displayName,
      photoURL: currentUser.photoURL,
      customName,
    });
    notifyListeners();
  }

  function isConfigured() {
    return Boolean(window.QuizGoogleConfig && window.QuizGoogleConfig.isConfigured());
  }

  function waitForGoogleGsi(maxAttempts = 30, intervalMs = 200) {
    return new Promise((resolve) => {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        resolve(true);
        return;
      }
      let attempts = 0;
      const timer = window.setInterval(() => {
        attempts += 1;
        if (window.google && window.google.accounts && window.google.accounts.id) {
          window.clearInterval(timer);
          resolve(true);
        } else if (attempts >= maxAttempts) {
          window.clearInterval(timer);
          resolve(false);
        }
      }, intervalMs);
    });
  }

  async function initInternal(force = false) {
    restoreSession();
    notifyListeners();

    if (!isConfigured()) {
      initializedClientId = null;
      return false;
    }

    const clientId = window.QuizGoogleConfig.getClientId();
    if (!force && initializedClientId === clientId) {
      return true;
    }

    const ready = await waitForGoogleGsi();
    if (!ready) {
      return false;
    }

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredentialResponse,
      auto_select: false,
    });
    initializedClientId = clientId;
    return true;
  }

  function init() {
    if (!initPromise) {
      initPromise = initInternal(false).catch(() => false);
    }
    return initPromise;
  }

  function reinitialize() {
    initializedClientId = null;
    initPromise = initInternal(true).catch(() => false);
    return initPromise;
  }

  function renderSignInButton(containerEl, theme) {
    if (!containerEl) return false;
    containerEl.innerHTML = '';

    if (!isConfigured()) {
      return false;
    }

    if (
      initializedClientId === window.QuizGoogleConfig.getClientId()
      && window.google
      && window.google.accounts
      && window.google.accounts.id
    ) {
      window.google.accounts.id.renderButton(containerEl, {
        theme: theme === 'dark' ? 'filled_black' : 'outline',
        size: 'large',
        type: 'standard',
        shape: 'pill',
        text: 'continue_with',
        width: 320,
      });
      return true;
    }

    init().then((ok) => {
      if (ok && isConfigured() && window.google && window.google.accounts && window.google.accounts.id) {
        containerEl.innerHTML = '';
        window.google.accounts.id.renderButton(containerEl, {
          theme: theme === 'dark' ? 'filled_black' : 'outline',
          size: 'large',
          type: 'standard',
          shape: 'pill',
          text: 'continue_with',
          width: 320,
        });
      }
    });
    return false;
  }

  function getUser() {
    return currentUser;
  }

  function onChange(listener) {
    if (typeof listener !== 'function') return () => {};
    listeners.add(listener);
    listener(currentUser);
    return () => listeners.delete(listener);
  }

  function updateDisplayName(newName) {
    if (!currentUser) {
      throw new Error('No user is signed in.');
    }
    const cleanName = (newName || '').trim().slice(0, 40);
    if (!cleanName) {
      throw new Error('Display name cannot be empty.');
    }
    saveCustomName(currentUser.uid, cleanName);
    currentUser = {
      ...currentUser,
      displayName: cleanName,
      customName: cleanName,
    };
    const saved = safeReadJson(USER_KEY, {});
    safeWriteJson(USER_KEY, { ...saved, customName: cleanName });
    notifyListeners();
    return currentUser;
  }

  function signOutUser() {
    try {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.disableAutoSelect();
      }
    } catch {
      // Ignore GIS cleanup errors
    }
    try {
      window.localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors
    }
    currentUser = null;
    notifyListeners();
  }

  restoreSession();

  return {
    init,
    reinitialize,
    isConfigured,
    getUser,
    onChange,
    renderSignInButton,
    updateDisplayName,
    signOutUser,
    decodeJwtPayload,
  };
})();
