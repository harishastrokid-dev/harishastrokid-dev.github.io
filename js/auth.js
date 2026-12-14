/**
 * Firebase Authentication & Cloud Firestore Sync Module for TriviaPulse
 * Loads Firebase v11.6.0 SDK modules dynamically only when configured.
 */
const FIREBASE_SDK_VERSION = '11.6.0';
const SDK_BASE = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;

let sdk = null;
let firebaseApp = null;
let auth = null;
let db = null;
let authUnsubscribe = null;
let currentUser = null;
let initPromise = null;
const listeners = new Set();

function normalizeUser(fbUser) {
  if (!fbUser) return null;
  const providerData = Array.isArray(fbUser.providerData) && fbUser.providerData.length > 0
    ? fbUser.providerData[0]
    : null;
  return {
    uid: fbUser.uid,
    email: fbUser.email || '',
    displayName: fbUser.displayName || '',
    photoURL: fbUser.photoURL || '',
    providerId: providerData ? providerData.providerId : 'password',
  };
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

async function loadFirebaseSdk() {
  if (sdk) return sdk;
  const [appMod, authMod, fsMod] = await Promise.all([
    import(`${SDK_BASE}/firebase-app.js`),
    import(`${SDK_BASE}/firebase-auth.js`),
    import(`${SDK_BASE}/firebase-firestore.js`),
  ]);
  sdk = { appMod, authMod, fsMod };
  return sdk;
}

async function initInternal(forceReinit = false) {
  const cfgHelper = window.QuizFirebaseConfig;
  const config = cfgHelper ? cfgHelper.getActiveConfig() : null;
  if (!config) {
    currentUser = null;
    notifyListeners();
    return false;
  }

  const loaded = await loadFirebaseSdk();
  const { initializeApp, getApps, deleteApp } = loaded.appMod;
  const { getAuth, onAuthStateChanged } = loaded.authMod;
  const { getFirestore } = loaded.fsMod;

  if (forceReinit && firebaseApp) {
    if (authUnsubscribe) {
      authUnsubscribe();
      authUnsubscribe = null;
    }
    try {
      await deleteApp(firebaseApp);
    } catch {
      // Ignore cleanup error
    }
    firebaseApp = null;
    auth = null;
    db = null;
  }

  if (!firebaseApp) {
    const existing = getApps();
    firebaseApp = existing.length > 0 ? existing[0] : initializeApp(config);
    auth = getAuth(firebaseApp);
    try {
      db = getFirestore(firebaseApp);
    } catch {
      db = null;
    }

    authUnsubscribe = onAuthStateChanged(auth, (fbUser) => {
      currentUser = normalizeUser(fbUser);
      notifyListeners();
    });
  }

  return true;
}

function init() {
  if (!initPromise) {
    initPromise = initInternal(false).catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

async function reinitialize() {
  initPromise = initInternal(true).catch((err) => {
    initPromise = null;
    throw err;
  });
  return initPromise;
}

function isConfigured() {
  return Boolean(window.QuizFirebaseConfig && window.QuizFirebaseConfig.isConfigured());
}

function isCloudDbReady() {
  return Boolean(db);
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

async function ensureAuthReady() {
  if (!isConfigured()) {
    throw new Error('Firebase is not configured yet. Add your Firebase Web App config first.');
  }
  await init();
  if (!auth || !sdk) {
    throw new Error('Firebase Authentication failed to initialize.');
  }
}

async function signInWithGoogle() {
  await ensureAuthReady();
  const { GoogleAuthProvider, signInWithPopup } = sdk.authMod;
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  currentUser = normalizeUser(cred.user);
  notifyListeners();
  return currentUser;
}

async function signInWithEmail(email, password) {
  await ensureAuthReady();
  const { signInWithEmailAndPassword } = sdk.authMod;
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  currentUser = normalizeUser(cred.user);
  notifyListeners();
  return currentUser;
}

async function signUpWithEmail(displayName, email, password) {
  await ensureAuthReady();
  const { createUserWithEmailAndPassword, updateProfile } = sdk.authMod;
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanName = (displayName || '').trim().slice(0, 40);
  if (cleanName) {
    await updateProfile(cred.user, { displayName: cleanName });
  }
  currentUser = normalizeUser(cred.user);
  if (cleanName && currentUser) {
    currentUser.displayName = cleanName;
  }
  notifyListeners();
  return currentUser;
}

async function sendPasswordReset(email) {
  await ensureAuthReady();
  const { sendPasswordResetEmail } = sdk.authMod;
  await sendPasswordResetEmail(auth, email.trim());
}

async function updateDisplayName(newName) {
  await ensureAuthReady();
  if (!auth.currentUser) throw new Error('No user is signed in.');
  const { updateProfile } = sdk.authMod;
  const cleanName = (newName || '').trim().slice(0, 40);
  if (!cleanName) throw new Error('Display name cannot be empty.');
  await updateProfile(auth.currentUser, { displayName: cleanName });
  currentUser = normalizeUser(auth.currentUser);
  if (currentUser) currentUser.displayName = cleanName;
  notifyListeners();

  if (db && currentUser) {
    try {
      const { doc, setDoc } = sdk.fsMod;
      await setDoc(
        doc(db, 'users', currentUser.uid),
        { displayName: cleanName, updatedAt: new Date().toISOString() },
        { merge: true }
      );
    } catch {
      // Ignore Firestore write error if DB isn't provisioned yet
    }
  }
  return currentUser;
}

async function signOutUser() {
  if (!auth || !sdk) {
    currentUser = null;
    notifyListeners();
    return;
  }
  const { signOut } = sdk.authMod;
  await signOut(auth);
  currentUser = null;
  notifyListeners();
}

async function loadUserCloudData(uid) {
  if (!uid || !db || !sdk) return null;
  try {
    const { doc, getDoc } = sdk.fsMod;
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? snap.data() : null;
  } catch {
    return null;
  }
}

async function saveUserCloudData(uid, { displayName, stats, customQuizzes }) {
  if (!uid || !db || !sdk) return false;
  try {
    const { doc, setDoc } = sdk.fsMod;
    const payload = {
      updatedAt: new Date().toISOString(),
    };
    if (typeof displayName === 'string' && displayName.trim()) {
      payload.displayName = displayName.trim().slice(0, 40);
    }
    if (stats && typeof stats === 'object') {
      payload.stats = stats;
    }
    if (Array.isArray(customQuizzes)) {
      payload.customQuizzes = customQuizzes.slice(0, 50);
    }
    await setDoc(doc(db, 'users', uid), payload, { merge: true });
    return true;
  } catch {
    return false;
  }
}

async function publishCloudScore(entry) {
  if (!db || !sdk || !currentUser) return null;
  try {
    const { collection, addDoc } = sdk.fsMod;
    const docPayload = {
      uid: currentUser.uid,
      name: (entry.name || currentUser.displayName || 'Player').trim().slice(0, 30) || 'Player',
      mode: ['survival', 'classic', 'daily'].includes(entry.mode) ? entry.mode : 'survival',
      score: Math.max(0, Math.min(500000, Math.round(Number(entry.score) || 0))),
      correct: Math.max(0, Math.round(Number(entry.correct) || 0)),
      total: Math.max(0, Math.round(Number(entry.total) || 0)),
      accuracy: Math.max(0, Math.min(100, Math.round(Number(entry.accuracy) || 0))),
      streak: Math.max(0, Math.round(Number(entry.streak) || 0)),
      category: String(entry.category || 'all'),
      categoryLabel: String(entry.categoryLabel || ''),
      difficulty: String(entry.difficulty || 'all'),
      date: entry.date || new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, 'leaderboard'), docPayload);
    return { id: docRef.id, ...docPayload };
  } catch {
    return null;
  }
}

async function fetchCloudLeaderboard(maxCount = 50) {
  if (!isConfigured()) return [];
  try {
    await init();
  } catch {
    return [];
  }
  if (!db || !sdk) return [];
  try {
    const { collection, query, orderBy, limit, getDocs } = sdk.fsMod;
    const q = query(collection(db, 'leaderboard'), orderBy('score', 'desc'), limit(maxCount));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data(), isCloud: true }));
  } catch {
    return [];
  }
}

function mapAuthError(err) {
  const code = err && err.code ? String(err.code) : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Browser blocked the sign-in popup. Please allow popups for this site and try again.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in Firebase. Add harishastrokid-dev.github.io (and localhost) in Firebase Console → Authentication → Settings → Authorized domains.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled yet in Firebase Console → Authentication → Sign-in method.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Firebase. Check your internet connection.';
    default:
      return (err && err.message) ? err.message : 'Authentication failed. Please try again.';
  }
}

window.QuizAuth = {
  init,
  reinitialize,
  isConfigured,
  isCloudDbReady,
  getUser,
  onChange,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  sendPasswordReset,
  updateDisplayName,
  signOutUser,
  loadUserCloudData,
  saveUserCloudData,
  publishCloudScore,
  fetchCloudLeaderboard,
  mapAuthError,
};

if (isConfigured()) {
  init().catch(() => {});
}

window.dispatchEvent(new CustomEvent('quizauth:ready'));
