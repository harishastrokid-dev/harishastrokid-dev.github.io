/**
 * Firebase Project Configuration for TriviaPulse
 *
 * Replace the placeholder values below with your Firebase Web App config
 * from Firebase Console -> Project Settings -> Your apps -> SDK setup and configuration.
 */
window.FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

window.QuizFirebaseConfig = (() => {
  const OVERRIDE_KEY = 'triviapulse_firebase_config_override_v1';
  const REQUIRED_FIELDS = ['apiKey', 'authDomain', 'projectId', 'appId'];

  function isValidConfig(cfg) {
    if (!cfg || typeof cfg !== 'object') return false;
    return REQUIRED_FIELDS.every((field) => {
      const val = cfg[field];
      return typeof val === 'string' && val.trim().length > 0 && !val.trim().startsWith('YOUR_');
    });
  }

  function getOverrideConfig() {
    try {
      const raw = window.localStorage.getItem(OVERRIDE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return isValidConfig(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  function getActiveConfig() {
    const override = getOverrideConfig();
    if (override) return override;
    if (isValidConfig(window.FIREBASE_CONFIG)) return window.FIREBASE_CONFIG;
    return null;
  }

  function isConfigured() {
    return Boolean(getActiveConfig());
  }

  function saveOverrideConfig(cfg) {
    if (!isValidConfig(cfg)) {
      throw new Error('Config must include valid apiKey, authDomain, projectId, and appId.');
    }
    const clean = {
      apiKey: cfg.apiKey.trim(),
      authDomain: cfg.authDomain.trim(),
      projectId: cfg.projectId.trim(),
      storageBucket: typeof cfg.storageBucket === 'string' ? cfg.storageBucket.trim() : '',
      messagingSenderId: typeof cfg.messagingSenderId === 'string' ? cfg.messagingSenderId.trim() : '',
      appId: cfg.appId.trim(),
    };
    window.localStorage.setItem(OVERRIDE_KEY, JSON.stringify(clean));
    return clean;
  }

  function clearOverrideConfig() {
    try {
      window.localStorage.removeItem(OVERRIDE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  /**
   * Parses either JSON or a pasted Firebase Console JS snippet (`const firebaseConfig = { ... };`)
   * without using eval().
   */
  function parseConfigInput(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      throw new Error('Please paste your Firebase configuration object.');
    }

    const startIdx = rawText.indexOf('{');
    const endIdx = rawText.lastIndexOf('}');
    if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
      throw new Error('Could not find a { ... } configuration object.');
    }

    const slice = rawText.slice(startIdx, endIdx + 1);

    // Fast path: already valid JSON
    try {
      const direct = JSON.parse(slice);
      if (isValidConfig(direct)) return direct;
    } catch {
      // Fall through to JS-object-literal normalization
    }

    // Normalize JS object literal (single quotes, unquoted keys, comments, trailing commas) -> JSON
    let out = '';
    let i = 0;
    const len = slice.length;

    while (i < len) {
      const ch = slice[i];

      // Strip single-line comments outside strings
      if (ch === '/' && slice[i + 1] === '/') {
        while (i < len && slice[i] !== '\n') i++;
        continue;
      }

      // Strip block comments outside strings
      if (ch === '/' && slice[i + 1] === '*') {
        i += 2;
        while (i < len && !(slice[i] === '*' && slice[i + 1] === '/')) i++;
        i += 2;
        continue;
      }

      // Copy double-quoted or convert single-quoted strings
      if (ch === '"' || ch === "'") {
        const quote = ch;
        out += '"';
        i++;
        while (i < len) {
          const c = slice[i];
          if (c === '\\' && i + 1 < len) {
            const next = slice[i + 1];
            if (quote === "'" && next === "'") {
              out += "'";
            } else if (quote === "'" && next === '"') {
              out += '\\"';
            } else {
              out += c + next;
            }
            i += 2;
            continue;
          }
          if (c === quote) {
            i++;
            break;
          }
          if (quote === "'" && c === '"') {
            out += '\\"';
          } else {
            out += c;
          }
          i++;
        }
        out += '"';
        continue;
      }

      out += ch;
      i++;
    }

    // Quote unquoted keys right after { or , and strip trailing commas before } or ]
    const normalized = out
      .replace(/([{,]\s*)([A-Za-z_$][A-Za-z0-9_$]*)\s*:/g, '$1"$2":')
      .replace(/,\s*([}\]])/g, '$1');

    let parsed;
    try {
      parsed = JSON.parse(normalized);
    } catch {
      throw new Error('Could not parse configuration. Paste the firebaseConfig object or JSON.');
    }

    if (!isValidConfig(parsed)) {
      throw new Error('Config is missing required fields (apiKey, authDomain, projectId, appId).');
    }

    return parsed;
  }

  return {
    isValidConfig,
    getActiveConfig,
    isConfigured,
    saveOverrideConfig,
    clearOverrideConfig,
    parseConfigInput,
  };
})();
