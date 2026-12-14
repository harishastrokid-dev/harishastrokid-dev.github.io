/**
 * TriviaPulse Full Website Application
 * Hash-routed multi-page web app: Home, Play Arena, Categories, Create Quiz, Leaderboard, Rules & FAQ.
 */
(() => {
  const {
    CATEGORIES,
    QUESTIONS,
    setWebQuestions,
    getWebQuestions,
    getAllQuestions,
    getCategoryById,
    countQuestions,
    getTodayKey,
    getDailyQuestions,
  } = window.QuizData;
  const WebFacts = window.QuizWebFacts;
  const Storage = window.QuizStorage;
  const Sound = window.QuizSound;
  const Confetti = window.QuizConfetti;

  const QUESTION_TIME_SEC = 20;
  const TIMER_CIRCUMFERENCE = 2 * Math.PI * 20;
  const GAUGE_CIRCUMFERENCE = 2 * Math.PI * 50;
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
  const VALID_PAGES = ['home', 'play', 'categories', 'create', 'leaderboard', 'about'];

  const CATEGORY_ICONS = {
    sparkles: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>`,
    atom: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    landmark: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    film: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    custom: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  };

  const BADGE_ICONS = {
    flag: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
    star: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    pen: CATEGORY_ICONS.custom,
  };

  const CHECK_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const CROSS_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

  const $ = (id) => document.getElementById(id);

  // ======================== DOM REFS ========================
  const pages = {
    home: $('page-home'),
    play: $('page-play'),
    categories: $('page-categories'),
    create: $('page-create'),
    leaderboard: $('page-leaderboard'),
    about: $('page-about'),
  };

  const arenaViews = {
    setup: $('arena-setup'),
    quiz: $('arena-quiz'),
    results: $('arena-results'),
  };

  const els = {
    confettiCanvas: $('confetti-canvas'),
    toastContainer: $('toast-container'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),
    mobileMenuBtn: $('mobile-menu-btn'),
    mobileNavDrawer: $('mobile-nav-drawer'),
    navQuickPlayBtn: $('nav-quick-play-btn'),
    soundToggleBtn: $('sound-toggle-btn'),
    soundOnIcon: $('sound-on-icon'),
    soundOffIcon: $('sound-off-icon'),
    themeToggleBtn: $('theme-toggle-btn'),
    themeSunIcon: $('theme-sun-icon'),
    themeMoonIcon: $('theme-moon-icon'),

    // Home
    heroPlaySurvivalBtn: $('hero-play-survival-btn'),
    heroDailyBtn: $('hero-daily-btn'),
    cardDailyStartBtn: $('card-daily-start-btn'),
    dailyDateLabel: $('daily-date-label'),
    dailyStatusPill: $('daily-status-pill'),
    homeStatStreak: $('home-stat-streak'),
    homeStatGames: $('home-stat-games'),
    homeStatBadges: $('home-stat-badges'),
    homeTotalQuestionsNum: $('home-total-questions-num'),
    webFactsStatusChip: $('web-facts-status-chip'),
    refreshWebFactsBtn: $('refresh-web-facts-btn'),
    playWebFactsBtn: $('play-web-facts-btn'),
    webFactsGrid: $('web-facts-grid'),
    homeCategoriesGrid: $('home-categories-grid'),

    // Play Arena Setup
    arenaHeroTitle: $('arena-hero-title'),
    arenaHeroSubtitle: $('arena-hero-subtitle'),
    modeCards: document.querySelectorAll('.mode-card'),
    arenaCategoryPanel: $('arena-category-panel'),
    categoryGrid: $('category-grid'),
    availableCountBadge: $('available-count-badge'),
    difficultyGroup: $('difficulty-group'),
    difficultyBtns: document.querySelectorAll('#difficulty-control .seg-btn'),
    questionCountGroup: $('question-count-group'),
    countBtns: document.querySelectorAll('#count-control .seg-btn'),
    timerToggleBtn: $('timer-toggle-btn'),
    timerToggleLabel: $('timer-toggle-label'),
    launchSummary: $('launch-summary'),
    startQuizBtn: $('start-quiz-btn'),

    // Play Arena Active Quiz
    quitQuizBtn: $('quit-quiz-btn'),
    hudCategoryPill: $('hud-category-pill'),
    hudModePill: $('hud-mode-pill'),
    hudProgressLabel: $('hud-progress-label'),
    hudProgressValue: $('hud-progress-value'),
    hudStreakValue: $('hud-streak-value'),
    hudScoreValue: $('hud-score-value'),
    timerWidget: $('timer-widget'),
    timerRingProgress: $('timer-ring-progress'),
    timerSeconds: $('timer-seconds'),
    quizProgressBar: $('quiz-progress-bar'),
    questionDifficultyBadge: $('question-difficulty-badge'),
    questionWebBadge: $('question-web-badge'),
    questionTopicTag: $('question-topic-tag'),
    questionText: $('question-text'),
    optionsList: $('options-list'),
    feedbackBox: $('feedback-box'),
    feedbackIcon: $('feedback-icon'),
    feedbackHeading: $('feedback-heading'),
    feedbackPoints: $('feedback-points'),
    feedbackExplanation: $('feedback-explanation'),
    feedbackSourceLink: $('feedback-source-link'),
    nextQuestionBtn: $('next-question-btn'),
    nextBtnLabel: $('next-btn-label'),

    // Play Arena Results
    newRecordBanner: $('new-record-banner'),
    gaugeFg: $('gauge-fg'),
    resultsPrimaryMetric: $('results-primary-metric'),
    resultsPrimaryLabel: $('results-primary-label'),
    resultsRankBadge: $('results-rank-badge'),
    resultsTitle: $('results-title'),
    resultsSubtitle: $('results-subtitle'),
    resScore: $('res-score'),
    resCorrect: $('res-correct'),
    resStreak: $('res-streak'),
    resAvgTime: $('res-avg-time'),
    saveScoreForm: $('save-score-form'),
    playerNameInput: $('player-name-input'),
    saveScoreBtn: $('save-score-btn'),
    saveScoreStatus: $('save-score-status'),
    playAgainBtn: $('play-again-btn'),
    changeSetupBtn: $('change-setup-btn'),
    reviewCountBadge: $('review-count-badge'),
    reviewList: $('review-list'),

    // Categories Explorer
    categorySearchInput: $('category-search-input'),
    categoriesExplorerGrid: $('categories-explorer-grid'),
    categoriesCustomGrid: $('categories-custom-grid'),

    // Create Quiz Studio
    importQuizFile: $('import-quiz-file'),
    resetDraftBtn: $('reset-draft-btn'),
    customPackTitle: $('custom-pack-title'),
    customPackDesc: $('custom-pack-desc'),
    questionComposerForm: $('question-composer-form'),
    composerQuestion: $('composer-question'),
    composerOpt0: $('composer-opt-0'),
    composerOpt1: $('composer-opt-1'),
    composerOpt2: $('composer-opt-2'),
    composerOpt3: $('composer-opt-3'),
    composerDifficulty: $('composer-difficulty'),
    composerExplanation: $('composer-explanation'),
    draftCountBadge: $('draft-count-badge'),
    draftQuestionsList: $('draft-questions-list'),
    saveCustomPackBtn: $('save-custom-pack-btn'),
    savedPacksCount: $('saved-packs-count'),
    savedPacksList: $('saved-packs-list'),

    // Leaderboard Page
    lbClearScoresBtn: $('lb-clear-scores-btn'),
    profileGames: $('profile-games'),
    profileAccuracy: $('profile-accuracy'),
    profileBestStreak: $('profile-best-streak'),
    profileHighScore: $('profile-high-score'),
    lbModeBtns: document.querySelectorAll('#lb-mode-filter .seg-btn'),
    lbCategoryFilter: $('lb-category-filter'),
    lbPodium: $('lb-podium'),
    leaderboardBody: $('leaderboard-body'),
    categoryMasteryList: $('category-mastery-list'),
    achievementsProgressChip: $('achievements-progress-chip'),
    achievementsGrid: $('achievements-grid'),

    // About Page
    resetAllDataBtn: $('reset-all-data-btn'),

    // Auth & Account UI
    authOpenBtn: $('auth-open-btn'),
    authUserBtn: $('auth-user-btn'),
    authUserAvatar: $('auth-user-avatar'),
    authUserName: $('auth-user-name'),
    mobileAuthBtn: $('mobile-auth-btn'),
    homeAccountBanner: $('home-account-banner'),

    // Google Sign-In Modal
    authModal: $('auth-modal'),
    closeAuthModalBtn: $('close-auth-modal-btn'),
    googleSetupNotice: $('google-setup-notice'),
    googleClientidForm: $('google-clientid-form'),
    googleClientidInput: $('google-clientid-input'),
    googleClientidSaveBtn: $('google-clientid-save-btn'),
    googleClientidClearBtn: $('google-clientid-clear-btn'),
    authErrorBox: $('auth-error-box'),
    googleBtnSlot: $('google-btn-slot'),
    googleUnconfiguredHint: $('google-unconfigured-hint'),
    continueGuestBtn: $('continue-guest-btn'),

    // Account Modal
    accountModal: $('account-modal'),
    closeAccountModalBtn: $('close-account-modal-btn'),
    accountAvatarLg: $('account-avatar-lg'),
    accountDisplayName: $('account-display-name'),
    accountEmail: $('account-email'),
    accountSyncPill: $('account-sync-pill'),
    accountRenameForm: $('account-rename-form'),
    accountNameInput: $('account-name-input'),
    accountRenameBtn: $('account-rename-btn'),
    accountGotoStatsBtn: $('account-goto-stats-btn'),
    accountSignoutBtn: $('account-signout-btn'),

    // Settings Switches
    settingsThemeSwitch: $('settings-theme-switch'),
    settingsThemeLabel: $('settings-theme-label'),
    settingsSoundSwitch: $('settings-sound-switch'),
    settingsSoundLabel: $('settings-sound-label'),
    settingsTimerSwitch: $('settings-timer-switch'),
    settingsTimerLabel: $('settings-timer-label'),
    settingsWebfactsSwitch: $('settings-webfacts-switch'),
    settingsWebfactsLabel: $('settings-webfacts-label'),
    settingsRefreshWebBtn: $('settings-refresh-web-btn'),
    accountThemeSwitch: $('account-theme-switch'),
    accountThemeLabel: $('account-theme-label'),
  };

  // ======================== APP STATE ========================
  const prefs = Storage.getPrefs();

  const state = {
    activePage: 'home',
    arenaSubView: 'setup',
    user: null,
    authConnected: false,

    mode: ['survival', 'classic', 'daily'].includes(prefs.mode) ? prefs.mode : 'survival',
    category: prefs.category || 'all',
    customQuizId: null,
    difficulty: prefs.difficulty || 'all',
    questionCount: prefs.questionCount || 10,
    timerEnabled: prefs.timerEnabled !== false,
    soundEnabled: prefs.soundEnabled !== false,
    webFactsEnabled: prefs.webFactsEnabled !== false,
    webFactsData: null,
    webOnlyRun: false,
    theme: prefs.theme === 'dark' ? 'dark' : 'light',

    // Active run
    pool: [],
    deck: [],
    currentQuestion: null,
    questionNumber: 0,
    totalPlanned: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    answered: false,
    runEnded: false,
    history: [],
    totalTimeSpentMs: 0,
    questionStartTs: 0,
    scoreSavedForRun: false,

    // Timer
    timerInterval: null,
    timeRemainingMs: QUESTION_TIME_SEC * 1000,
    lastTickSecond: QUESTION_TIME_SEC,

    // Studio draft
    draftId: null,
    draftQuestions: [],

    // Leaderboard filters
    lbMode: 'all',
    lbCategory: 'all-filter',
    categorySearch: '',
  };

  // ======================== UTILITIES ========================
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function prepareQuestionInstance(rawQuestion) {
    const indexed = rawQuestion.options.map((text, idx) => ({
      text,
      isCorrect: idx === rawQuestion.correctIndex,
    }));
    const shuffled = shuffle(indexed);
    return {
      ...rawQuestion,
      options: shuffled.map((o) => o.text),
      correctIndex: shuffled.findIndex((o) => o.isCorrect),
    };
  }

  function capitalize(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(iso));
    } catch {
      return '';
    }
  }

  function showToast(title, body, variant = 'primary') {
    const toast = document.createElement('div');
    toast.className = `toast${variant === 'success' ? ' toast-success' : variant === 'warning' ? ' toast-warning' : ''}`;
    const tEl = document.createElement('div');
    tEl.className = 'toast-title';
    tEl.textContent = title;
    const bEl = document.createElement('div');
    bEl.className = 'toast-body';
    bEl.textContent = body;
    toast.append(tEl, bEl);
    els.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'opacity 200ms ease, transform 200ms ease';
      window.setTimeout(() => toast.remove(), 220);
    }, 3600);
  }

  function notifyNewAchievements(unlocked) {
    if (!unlocked || unlocked.length === 0) return;
    Sound.playAchievement();
    unlocked.forEach((badge) => {
      showToast(`Achievement Unlocked: ${badge.title}`, badge.desc, 'warning');
    });
  }

  // ======================== THEME, SOUND & PREFS ========================
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    const isDark = state.theme === 'dark';

    els.themeSunIcon.classList.toggle('hidden', !isDark);
    els.themeMoonIcon.classList.toggle('hidden', isDark);
    els.themeToggleBtn.setAttribute('aria-pressed', String(isDark));

    els.settingsThemeSwitch.classList.toggle('active', isDark);
    els.settingsThemeSwitch.setAttribute('aria-checked', String(isDark));
    els.settingsThemeLabel.textContent = isDark ? 'Dark Mode' : 'Light Mode';

    els.accountThemeSwitch.classList.toggle('active', isDark);
    els.accountThemeSwitch.setAttribute('aria-checked', String(isDark));
    els.accountThemeLabel.textContent = isDark ? 'Dark' : 'Light';

    Storage.savePrefs({ theme: state.theme });

    if (els.authModal && !els.authModal.classList.contains('hidden') && window.QuizAuth && window.QuizAuth.isConfigured()) {
      window.QuizAuth.renderSignInButton(els.googleBtnSlot, state.theme);
    }
  }

  function applySound(enabled) {
    state.soundEnabled = Boolean(enabled);
    Sound.setEnabled(state.soundEnabled);
    els.soundOnIcon.classList.toggle('hidden', !state.soundEnabled);
    els.soundOffIcon.classList.toggle('hidden', state.soundEnabled);
    els.soundToggleBtn.setAttribute('aria-pressed', String(state.soundEnabled));

    els.settingsSoundSwitch.classList.toggle('active', state.soundEnabled);
    els.settingsSoundSwitch.setAttribute('aria-checked', String(state.soundEnabled));
    els.settingsSoundLabel.textContent = state.soundEnabled ? 'On' : 'Off';

    Storage.savePrefs({ soundEnabled: state.soundEnabled });
  }

  function applyTimerPref(enabled) {
    state.timerEnabled = Boolean(enabled);
    els.timerToggleBtn.classList.toggle('active', state.timerEnabled);
    els.timerToggleBtn.setAttribute('aria-checked', String(state.timerEnabled));
    els.timerToggleLabel.textContent = state.timerEnabled ? 'On (Speed Bonus)' : 'Off (Untimed)';

    els.settingsTimerSwitch.classList.toggle('active', state.timerEnabled);
    els.settingsTimerSwitch.setAttribute('aria-checked', String(state.timerEnabled));
    els.settingsTimerLabel.textContent = state.timerEnabled ? 'On' : 'Off';

    Storage.savePrefs({ timerEnabled: state.timerEnabled });
  }

  function applyWebFactsPref(enabled) {
    state.webFactsEnabled = Boolean(enabled);
    els.settingsWebfactsSwitch.classList.toggle('active', state.webFactsEnabled);
    els.settingsWebfactsSwitch.setAttribute('aria-checked', String(state.webFactsEnabled));
    els.settingsWebfactsLabel.textContent = state.webFactsEnabled ? 'On' : 'Off';
    Storage.savePrefs({ webFactsEnabled: state.webFactsEnabled });

    if (state.webFactsEnabled && state.webFactsData && Array.isArray(state.webFactsData.questions)) {
      setWebQuestions(state.webFactsData.questions);
    } else if (!state.webFactsEnabled) {
      setWebQuestions([]);
    }

    updateTotalQuestionsHighlight();
    refreshActivePageView();
  }

  function updateTotalQuestionsHighlight() {
    const total = getAllQuestions(state.webFactsEnabled).length;
    els.homeTotalQuestionsNum.textContent = String(total);
  }

  function renderWebFactsSection() {
    const data = state.webFactsData;
    const facts = data && Array.isArray(data.facts) ? data.facts : [];
    const webQCount = getWebQuestions().length;

    updateTotalQuestionsHighlight();

    if (!state.webFactsEnabled) {
      els.webFactsStatusChip.textContent = 'Web search paused in Settings';
    } else if (data) {
      els.webFactsStatusChip.textContent = `${data.date} • ${webQCount} web Qs (${data.origin})`;
    } else {
      els.webFactsStatusChip.textContent = 'Searching web...';
    }

    els.playWebFactsBtn.disabled = !state.webFactsEnabled || webQCount === 0;
    els.webFactsGrid.innerHTML = '';

    if (facts.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'panel-card empty-state';
      empty.style.gridColumn = '1 / -1';
      empty.textContent = 'Daily web facts will appear here once connected to the internet (click "Search Web Now").';
      els.webFactsGrid.appendChild(empty);
      return;
    }

    facts.slice(0, 6).forEach((fact) => {
      const card = document.createElement('article');
      card.className = 'web-fact-card';

      const yearBadge = document.createElement('span');
      yearBadge.className = 'web-fact-year';
      yearBadge.textContent = fact.year ? `On This Day • ${fact.year}` : 'Daily Fact';

      const title = document.createElement('h3');
      title.className = 'web-fact-title';
      title.textContent = fact.title || 'Historic Highlight';

      const summary = document.createElement('p');
      summary.className = 'web-fact-summary';
      summary.textContent = fact.summary || '';

      card.append(yearBadge, title, summary);

      if (fact.url && /^https:\/\//i.test(fact.url)) {
        const link = document.createElement('a');
        link.className = 'web-fact-link';
        link.href = fact.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Read on Wikipedia ↗';
        card.appendChild(link);
      }

      els.webFactsGrid.appendChild(card);
    });
  }

  async function loadWebFacts(forceRefresh = false) {
    if (!WebFacts) return;
    els.refreshWebFactsBtn.disabled = true;
    els.refreshWebFactsBtn.textContent = 'Searching...';
    els.settingsRefreshWebBtn.disabled = true;
    els.settingsRefreshWebBtn.textContent = 'Searching...';
    if (forceRefresh) {
      els.webFactsStatusChip.textContent = 'Searching OpenTDB & Wikipedia...';
    }

    try {
      const data = await WebFacts.loadDailyWebFacts({ forceRefresh });
      state.webFactsData = data;
      if (!state.webFactsEnabled) {
        setWebQuestions([]);
      }
      renderWebFactsSection();
      refreshActivePageView();
      if (forceRefresh) {
        showToast(
          'Web Search Complete',
          `Loaded ${data.facts.length} daily facts and ${getWebQuestions().length} fresh web questions.`,
          'success'
        );
      }
    } catch {
      renderWebFactsSection();
      if (forceRefresh) {
        showToast('Web Search Unavailable', 'Could not reach live trivia APIs right now.', 'warning');
      }
    } finally {
      els.refreshWebFactsBtn.disabled = false;
      els.refreshWebFactsBtn.textContent = 'Search Web Now';
      els.settingsRefreshWebBtn.disabled = false;
      els.settingsRefreshWebBtn.textContent = 'Search Now';
    }
  }

  // ======================== GOOGLE AUTH & PROFILE ========================
  function getUserDisplayLabel(user) {
    if (!user) return 'Guest';
    if (user.displayName && user.displayName.trim()) return user.displayName.trim();
    if (user.email) return user.email.split('@')[0];
    return 'Player';
  }

  function renderAvatarElement(container, user) {
    container.textContent = '';
    if (user && user.photoURL && /^https:\/\//i.test(user.photoURL)) {
      const img = document.createElement('img');
      img.src = user.photoURL;
      img.alt = getUserDisplayLabel(user);
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', () => {
        container.textContent = getUserDisplayLabel(user).charAt(0).toUpperCase();
      });
      container.appendChild(img);
      return;
    }
    container.textContent = getUserDisplayLabel(user).charAt(0).toUpperCase();
  }

  function updateAuthUI(user) {
    state.user = user || null;
    const signedIn = Boolean(state.user);

    els.authOpenBtn.classList.toggle('hidden', signedIn);
    els.authUserBtn.classList.toggle('hidden', !signedIn);

    if (signedIn) {
      const label = getUserDisplayLabel(state.user);
      els.authUserName.textContent = label;
      renderAvatarElement(els.authUserAvatar, state.user);
      els.mobileAuthBtn.textContent = `Account (${label})`;

      els.homeAccountBanner.textContent = `Signed in with Google as ${label}`;
      els.homeAccountBanner.classList.remove('hidden');

      els.accountDisplayName.textContent = label;
      els.accountEmail.textContent = state.user.email || 'Google Account';
      els.accountNameInput.value = label;
      renderAvatarElement(els.accountAvatarLg, state.user);
      els.accountSyncPill.textContent = 'Google Account';
    } else {
      els.mobileAuthBtn.textContent = 'Sign In / Account';
      els.homeAccountBanner.classList.add('hidden');
      els.homeAccountBanner.textContent = '';
    }
  }

  function refreshActivePageView() {
    if (state.activePage === 'home') renderHomePage();
    if (state.activePage === 'play' && state.arenaSubView === 'setup') syncArenaSetupControls();
    if (state.activePage === 'categories') renderCategoriesExplorer();
    if (state.activePage === 'create') renderStudioPage();
    if (state.activePage === 'leaderboard') renderLeaderboardPage();
  }

  function connectAuth() {
    if (state.authConnected || !window.QuizAuth) return;
    state.authConnected = true;

    window.QuizAuth.onChange((user) => {
      const modalWasOpen = !els.authModal.classList.contains('hidden');
      Storage.setActiveAccount(user ? user.uid : null);
      updateAuthUI(user);

      if (user && modalWasOpen) {
        closeAuthModal();
        showToast('Signed In!', `Welcome, ${getUserDisplayLabel(user)}!`, 'success');
      }

      refreshActivePageView();
    });

    window.QuizAuth.init();
  }

  function clearAuthAlert() {
    els.authErrorBox.classList.add('hidden');
    els.authErrorBox.classList.remove('is-error', 'is-success');
    els.authErrorBox.textContent = '';
  }

  function showAuthAlert(message, type = 'error') {
    els.authErrorBox.textContent = message;
    els.authErrorBox.classList.remove('hidden', 'is-error', 'is-success');
    els.authErrorBox.classList.add(type === 'success' ? 'is-success' : 'is-error');
  }

  function syncGoogleModalState() {
    const configured = Boolean(window.QuizAuth && window.QuizAuth.isConfigured());
    els.googleSetupNotice.classList.toggle('hidden', configured);
    els.googleUnconfiguredHint.classList.toggle('hidden', configured);
    els.googleBtnSlot.classList.toggle('hidden', !configured);

    if (configured && window.QuizAuth) {
      window.QuizAuth.renderSignInButton(els.googleBtnSlot, state.theme);
    } else {
      els.googleBtnSlot.innerHTML = '';
    }
  }

  function openAuthModal() {
    Sound.playClick();
    clearAuthAlert();
    syncGoogleModalState();
    els.authModal.classList.remove('hidden');
  }

  function closeAuthModal() {
    els.authModal.classList.add('hidden');
    clearAuthAlert();
  }

  function openAccountModal() {
    if (!state.user) {
      openAuthModal('signin');
      return;
    }
    Sound.playClick();
    updateAuthUI(state.user);
    els.accountModal.classList.remove('hidden');
  }

  function closeAccountModal() {
    els.accountModal.classList.add('hidden');
  }

  // ======================== ROUTING ========================
  function canLeaveActiveQuiz() {
    if (
      state.activePage === 'play'
      && state.arenaSubView === 'quiz'
      && !state.runEnded
      && state.history.length > 0
    ) {
      return window.confirm('Leave your current quiz run?');
    }
    return true;
  }

  function resolvePageTarget(pageName) {
    if (pageName === 'settings') return 'about';
    return VALID_PAGES.includes(pageName) ? pageName : 'home';
  }

  function navigateTo(pageName, { skipConfirm = false, arenaSubView = null } = {}) {
    const target = resolvePageTarget(pageName);
    if (!skipConfirm && target !== state.activePage && !canLeaveActiveQuiz()) {
      return false;
    }

    if (target !== 'play') {
      stopTimer();
    }

    state.activePage = target;
    Object.entries(pages).forEach(([key, el]) => {
      el.classList.toggle('page-active', key === target);
    });

    els.navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === target));
    els.mobileNavLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === target));
    els.mobileNavDrawer.classList.add('hidden');
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');

    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }

    // Refresh target page view
    if (target === 'home') renderHomePage();
    if (target === 'play') {
      if (arenaSubView) {
        switchArenaSubView(arenaSubView);
      } else if (state.arenaSubView !== 'quiz') {
        switchArenaSubView('setup');
      }
      syncArenaSetupControls();
    }
    if (target === 'categories') renderCategoriesExplorer();
    if (target === 'create') renderStudioPage();
    if (target === 'leaderboard') renderLeaderboardPage();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    return true;
  }

  function switchArenaSubView(subName) {
    state.arenaSubView = subName;
    Object.entries(arenaViews).forEach(([key, el]) => {
      el.classList.toggle('subview-active', key === subName);
    });
  }

  function launchQuickRun({ mode = 'survival', category = 'all', customQuizId = null, difficulty = 'all', webOnly = false } = {}) {
    if (!canLeaveActiveQuiz()) return;
    state.mode = mode;
    state.category = customQuizId ? 'custom' : category;
    state.customQuizId = customQuizId;
    state.difficulty = difficulty;
    state.webOnlyRun = Boolean(webOnly);
    Storage.savePrefs({ mode: mode === 'daily' ? state.mode : mode, category: state.category });
    navigateTo('play', { skipConfirm: true, arenaSubView: 'quiz' });
    startQuiz();
  }

  // ======================== PAGE 1: HOME LANDING ========================
  function renderHomePage() {
    const stats = Storage.getStats();
    const todayKey = getTodayKey();
    const dailyDone = stats.dailyCompletedDates.includes(todayKey);

    els.homeStatStreak.textContent = String(stats.bestSurvivalStreak);
    els.homeStatGames.textContent = String(stats.gamesPlayed);
    els.homeStatBadges.textContent = `${stats.achievements.length} / ${Storage.ACHIEVEMENTS.length}`;

    try {
      els.dailyDateLabel.textContent = new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date());
    } catch {
      els.dailyDateLabel.textContent = todayKey;
    }

    els.dailyStatusPill.textContent = dailyDone ? 'Completed today ✓' : 'Not completed today';
    els.dailyStatusPill.classList.toggle('done', dailyDone);
    els.cardDailyStartBtn.textContent = dailyDone ? 'Replay Today\'s Challenge' : 'Launch Today\'s Challenge';

    renderWebFactsSection();

    // Featured 6 categories (exclude 'all')
    els.homeCategoriesGrid.innerHTML = '';
    const subjectCats = CATEGORIES.filter((c) => c.id !== 'all');
    subjectCats.forEach((cat) => {
      const count = countQuestions(cat.id, 'all', state.webFactsEnabled);
      const best = Storage.getBestScoreForCategory(cat.id);
      const card = document.createElement('article');
      card.className = 'showcase-card';
      card.style.setProperty('--cat-accent', cat.accent);

      card.innerHTML = `
        <div class="showcase-card-top">
          <span class="cat-icon-box" style="background:${cat.accent}" aria-hidden="true">${CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.sparkles}</span>
          <span class="muted-chip">${count} Qs</span>
        </div>
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
        <div class="showcase-card-actions">
          <span class="muted-chip">${best ? `Best ${best.score}` : 'Unplayed'}</span>
          <button type="button" class="text-link-btn">Until You Lose →</button>
        </div>
      `;

      card.querySelector('button').addEventListener('click', () => {
        launchQuickRun({ mode: 'survival', category: cat.id, difficulty: 'all' });
      });

      els.homeCategoriesGrid.appendChild(card);
    });
  }

  // ======================== PAGE 2: PLAY ARENA ========================
  function getActiveCustomPack() {
    if (!state.customQuizId) return null;
    return Storage.getCustomQuizzes().find((q) => q.id === state.customQuizId) || null;
  }

  function renderArenaCategoryGrid() {
    els.categoryGrid.innerHTML = '';

    // Built-in categories
    for (const cat of CATEGORIES) {
      const count = countQuestions(cat.id, state.difficulty, state.webFactsEnabled);
      const best = Storage.getBestScoreForCategory(cat.id);
      const selected = !state.customQuizId && state.category === cat.id;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `cat-card${selected ? ' selected' : ''}`;
      card.style.setProperty('--cat-accent', cat.accent);
      card.setAttribute('role', 'radio');
      card.setAttribute('aria-checked', String(selected));

      card.innerHTML = `
        <span class="cat-icon-box" aria-hidden="true">${CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.sparkles}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-desc">${cat.description}</span>
        <div class="cat-footer">
          <span>${count} Qs</span>
          ${best ? `<span class="cat-best-tag">Best ${best.score}</span>` : `<span>No record</span>`}
        </div>
      `;

      card.addEventListener('click', () => {
        Sound.playClick();
        state.category = cat.id;
        state.customQuizId = null;
        Storage.savePrefs({ category: cat.id });
        syncArenaSetupControls();
      });

      els.categoryGrid.appendChild(card);
    }

    // Custom user packs
    const customPacks = Storage.getCustomQuizzes();
    for (const pack of customPacks) {
      const selected = state.customQuizId === pack.id;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `cat-card${selected ? ' selected' : ''}`;
      card.style.setProperty('--cat-accent', '#7c3aed');
      card.setAttribute('role', 'radio');
      card.setAttribute('aria-checked', String(selected));

      const iconBox = document.createElement('span');
      iconBox.className = 'cat-icon-box';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = CATEGORY_ICONS.custom;

      const nameEl = document.createElement('span');
      nameEl.className = 'cat-name';
      nameEl.textContent = pack.title;

      const descEl = document.createElement('span');
      descEl.className = 'cat-desc';
      descEl.textContent = pack.description || 'Custom trivia pack';

      const foot = document.createElement('div');
      foot.className = 'cat-footer';
      foot.innerHTML = `<span>${pack.questions.length} Qs</span><span class="cat-best-tag">Custom Pack</span>`;

      card.append(iconBox, nameEl, descEl, foot);
      card.addEventListener('click', () => {
        Sound.playClick();
        state.category = 'custom';
        state.customQuizId = pack.id;
        syncArenaSetupControls();
      });

      els.categoryGrid.appendChild(card);
    }
  }

  function syncArenaSetupControls() {
    els.modeCards.forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('selected', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const isSurvival = state.mode === 'survival';
    const isDaily = state.mode === 'daily';
    const customPack = getActiveCustomPack();
    if (state.customQuizId && !customPack) {
      state.customQuizId = null;
      state.category = 'all';
    }

    if (isSurvival) {
      els.arenaHeroTitle.textContent = 'Until You Lose — Endless Survival';
      els.arenaHeroSubtitle.textContent = 'Fresh questions keep coming one after another until you miss one or run out of time.';
    } else if (isDaily) {
      els.arenaHeroTitle.textContent = 'Daily Challenge';
      els.arenaHeroSubtitle.textContent = 'Today\'s deterministic 10-question lineup across every category.';
    } else {
      els.arenaHeroTitle.textContent = 'Classic Fixed-Round Quiz';
      els.arenaHeroSubtitle.textContent = 'Pick your topic, difficulty, and round length.';
    }

    els.arenaCategoryPanel.classList.toggle('hidden', isDaily);
    els.difficultyGroup.classList.toggle('hidden', isDaily || Boolean(customPack));
    els.questionCountGroup.classList.toggle('hidden', isSurvival || isDaily);

    els.difficultyBtns.forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.difficulty === state.difficulty);
    });

    const available = isDaily
      ? 10
      : customPack
        ? customPack.questions.length
        : countQuestions(state.category, state.difficulty, state.webFactsEnabled);

    els.availableCountBadge.textContent = `${available} question${available === 1 ? '' : 's'} ready`;

    els.countBtns.forEach((btn) => {
      const val = Number(btn.dataset.count);
      btn.disabled = val > available;
      btn.classList.toggle('selected', val === state.questionCount);
    });

    if (state.mode === 'classic' && state.questionCount > available && available > 0) {
      state.questionCount = Math.min(5, available);
      els.countBtns.forEach((btn) => {
        btn.classList.toggle('selected', Number(btn.dataset.count) === state.questionCount);
      });
    }

    applyTimerPref(state.timerEnabled);

    if (!isDaily) {
      renderArenaCategoryGrid();
    }

    const catName = isDaily
      ? 'Daily Mix'
      : customPack
        ? customPack.title
        : getCategoryById(state.category).name;
    const diffLabel = isDaily || customPack
      ? 'Mixed Difficulty'
      : state.difficulty === 'all'
        ? 'All Difficulties'
        : `${capitalize(state.difficulty)} Difficulty`;
    const modeLabel = isSurvival
      ? 'Until You Lose (Endless)'
      : isDaily
        ? 'Daily Challenge (10 Qs)'
        : `Classic (${Math.min(state.questionCount, available)} Qs)`;

    els.launchSummary.textContent = `${modeLabel} • ${catName} • ${diffLabel}`;
    els.startQuizBtn.disabled = available === 0;
  }

  function buildMatchingPool() {
    if (state.webOnlyRun) {
      const webPool = getWebQuestions();
      return webPool.length > 0 ? webPool : getAllQuestions(true);
    }
    if (state.mode === 'daily') {
      return getDailyQuestions(10, state.webFactsEnabled);
    }
    const customPack = getActiveCustomPack();
    if (customPack) {
      return customPack.questions.map((q, i) => ({
        ...q,
        id: q.id || `${customPack.id}-${i}`,
        category: 'custom',
        customPackTitle: customPack.title,
      }));
    }
    return getAllQuestions(state.webFactsEnabled).filter((q) => {
      const matchCat = state.category === 'all' || q.category === state.category;
      const matchDiff = state.difficulty === 'all' || q.difficulty === state.difficulty;
      return matchCat && matchDiff;
    });
  }

  function refillDeck(avoidId) {
    let fresh;
    if (state.mode === 'daily') {
      fresh = state.pool.slice();
    } else if (state.mode === 'survival' && !state.webOnlyRun) {
      const webPart = shuffle(state.pool.filter((q) => q.isWebFact));
      const basePart = shuffle(state.pool.filter((q) => !q.isWebFact));
      fresh = [...webPart, ...basePart];
    } else {
      fresh = shuffle(state.pool);
    }
    if (state.mode !== 'daily' && fresh.length > 1 && avoidId && fresh[0].id === avoidId) {
      const swapIdx = fresh.length - 1;
      [fresh[0], fresh[swapIdx]] = [fresh[swapIdx], fresh[0]];
    }
    state.deck = fresh;
  }

  function startQuiz() {
    Sound.playClick();
    stopTimer();

    state.pool = buildMatchingPool();
    if (state.pool.length === 0) return;

    refillDeck(null);
    state.questionNumber = 0;
    state.totalPlanned = state.mode === 'survival'
      ? Infinity
      : state.mode === 'daily'
        ? state.pool.length
        : Math.min(state.questionCount, state.pool.length);

    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.answered = false;
    state.runEnded = false;
    state.history = [];
    state.totalTimeSpentMs = 0;
    state.scoreSavedForRun = false;

    const customPack = getActiveCustomPack();
    els.hudCategoryPill.textContent = state.webOnlyRun
      ? 'Today\'s Web Facts'
      : state.mode === 'daily'
        ? 'Daily Mix'
        : customPack
          ? customPack.title
          : getCategoryById(state.category).shortName;

    els.hudModePill.textContent = state.mode === 'survival'
      ? 'Until You Lose'
      : state.mode === 'daily'
        ? 'Daily Challenge'
        : 'Classic';
    els.hudModePill.className = `mode-hud-pill${state.mode === 'classic' ? ' classic-mode' : state.mode === 'daily' ? ' daily-mode' : ''}`;
    els.timerWidget.classList.toggle('hidden', !state.timerEnabled);

    switchArenaSubView('quiz');
    loadNextQuestion();
  }

  function loadNextQuestion() {
    stopTimer();

    if (state.mode !== 'survival' && state.questionNumber >= state.totalPlanned) {
      finishQuiz();
      return;
    }

    if (state.deck.length === 0) {
      const prevId = state.currentQuestion ? state.currentQuestion.id : null;
      refillDeck(prevId);
      if (state.mode === 'survival' && state.questionNumber > 0) {
        showToast('Deck Cleared!', 'Reshuffling fresh questions so your survival streak continues.', 'success');
      }
    }

    const rawQ = state.deck.shift();
    state.currentQuestion = prepareQuestionInstance(rawQ);
    state.questionNumber += 1;
    state.answered = false;
    state.questionStartTs = performance.now();

    renderQuestion();
    if (state.timerEnabled) startTimer();
  }

  function renderQuestion() {
    const q = state.currentQuestion;
    const isSurvival = state.mode === 'survival';

    els.hudProgressLabel.textContent = isSurvival ? 'Question' : 'Progress';
    els.hudProgressValue.textContent = isSurvival
      ? `#${state.questionNumber}`
      : `${state.questionNumber} / ${state.totalPlanned}`;
    els.hudStreakValue.textContent = state.streak > 0 ? `${state.streak}x` : '0';
    els.hudStreakValue.classList.toggle('hot', state.streak >= 3);
    els.hudScoreValue.textContent = state.score.toLocaleString();

    if (isSurvival) {
      const milestonePct = ((state.correctCount % 10) / 10) * 100;
      els.quizProgressBar.style.width = `${Math.max(8, milestonePct === 0 && state.correctCount > 0 ? 100 : milestonePct)}%`;
    } else {
      const pct = ((state.questionNumber - 1) / state.totalPlanned) * 100;
      els.quizProgressBar.style.width = `${Math.max(5, pct)}%`;
    }

    const diff = q.difficulty || 'medium';
    els.questionDifficultyBadge.textContent = capitalize(diff);
    els.questionDifficultyBadge.className = `diff-badge diff-${diff}`;
    if (q.isWebFact) {
      els.questionWebBadge.textContent = q.source || 'Fresh from Web';
      els.questionWebBadge.classList.remove('hidden');
    } else {
      els.questionWebBadge.classList.add('hidden');
    }
    els.questionTopicTag.textContent = q.customPackTitle || getCategoryById(q.category).name;
    els.questionText.textContent = q.question;

    els.optionsList.innerHTML = '';
    q.options.forEach((optText, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(index);

      const keySpan = document.createElement('span');
      keySpan.className = 'option-key';
      keySpan.textContent = OPTION_LETTERS[index];

      const labelSpan = document.createElement('span');
      labelSpan.className = 'option-label';
      labelSpan.textContent = optText;

      const iconSpan = document.createElement('span');
      iconSpan.className = 'option-status-icon';
      iconSpan.setAttribute('aria-hidden', 'true');

      btn.append(keySpan, labelSpan, iconSpan);
      btn.addEventListener('click', () => handleAnswer(index));
      els.optionsList.appendChild(btn);
    });

    els.feedbackBox.classList.add('hidden');
    els.feedbackBox.classList.remove('is-correct', 'is-wrong');
    els.feedbackSourceLink.classList.add('hidden');
  }

  function startTimer() {
    stopTimer();
    state.timeRemainingMs = QUESTION_TIME_SEC * 1000;
    state.lastTickSecond = QUESTION_TIME_SEC;
    updateTimerUI();

    const startTs = performance.now();
    state.timerInterval = window.setInterval(() => {
      const elapsed = performance.now() - startTs;
      state.timeRemainingMs = Math.max(0, QUESTION_TIME_SEC * 1000 - elapsed);
      const secLeft = Math.ceil(state.timeRemainingMs / 1000);

      if (secLeft !== state.lastTickSecond) {
        state.lastTickSecond = secLeft;
        if (secLeft > 0 && secLeft <= 5) Sound.playTick();
      }

      updateTimerUI();

      if (state.timeRemainingMs <= 0) {
        stopTimer();
        handleAnswer(-1);
      }
    }, 80);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerUI() {
    const ratio = state.timeRemainingMs / (QUESTION_TIME_SEC * 1000);
    const secLeft = Math.ceil(state.timeRemainingMs / 1000);
    els.timerSeconds.textContent = String(secLeft);
    els.timerRingProgress.style.strokeDashoffset = String(TIMER_CIRCUMFERENCE * (1 - ratio));
    els.timerWidget.classList.toggle('warning', secLeft <= 10 && secLeft > 5);
    els.timerWidget.classList.toggle('danger', secLeft <= 5);
  }

  function computePoints(difficulty, remainingMs, streakAfter) {
    const baseMap = { easy: 100, medium: 150, hard: 200 };
    const base = baseMap[difficulty] || 150;
    const speedBonus = state.timerEnabled
      ? Math.round((remainingMs / (QUESTION_TIME_SEC * 1000)) * 50)
      : 0;
    const streakBonus = streakAfter > 1 ? Math.min(streakAfter - 1, 10) * 20 : 0;
    return { total: base + speedBonus + streakBonus, base, speedBonus, streakBonus };
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;
    stopTimer();

    const q = state.currentQuestion;
    const elapsedMs = Math.min(
      performance.now() - state.questionStartTs,
      state.timerEnabled ? QUESTION_TIME_SEC * 1000 : 120000
    );
    state.totalTimeSpentMs += elapsedMs;

    const timedOut = selectedIndex === -1;
    const isCorrect = !timedOut && selectedIndex === q.correctIndex;
    let pointsInfo = { total: 0, base: 0, speedBonus: 0, streakBonus: 0 };

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      pointsInfo = computePoints(q.difficulty, state.timeRemainingMs, state.streak);
      state.score += pointsInfo.total;
      Sound.playCorrect();
    } else {
      state.streak = 0;
      Sound.playWrong();
      if (state.mode === 'survival') {
        state.runEnded = true;
      }
    }

    state.history.push({
      question: q.question,
      category: q.category || 'custom',
      difficulty: q.difficulty || 'medium',
      options: q.options,
      correctIndex: q.correctIndex,
      selectedIndex,
      timedOut,
      isCorrect,
      explanation: q.explanation || 'No explanation provided.',
      points: pointsInfo.total,
    });

    const optionButtons = els.optionsList.querySelectorAll('.option-btn');
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      const iconBox = btn.querySelector('.option-status-icon');
      if (idx === q.correctIndex) {
        btn.classList.add('correct');
        iconBox.innerHTML = CHECK_SVG;
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add('wrong');
        iconBox.innerHTML = CROSS_SVG;
      } else {
        btn.classList.add('dimmed');
      }
    });

    els.hudScoreValue.textContent = state.score.toLocaleString();
    els.hudStreakValue.textContent = state.streak > 0 ? `${state.streak}x` : '0';
    els.hudStreakValue.classList.toggle('hot', state.streak >= 3);

    if (state.mode !== 'survival') {
      els.quizProgressBar.style.width = `${(state.questionNumber / state.totalPlanned) * 100}%`;
    } else if (isCorrect) {
      const milestonePct = ((state.correctCount % 10) / 10) * 100;
      els.quizProgressBar.style.width = `${milestonePct === 0 ? 100 : milestonePct}%`;
    }

    els.feedbackBox.classList.remove('hidden', 'is-correct', 'is-wrong');
    els.feedbackBox.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    els.feedbackIcon.innerHTML = isCorrect ? CHECK_SVG : CROSS_SVG;

    if (isCorrect) {
      els.feedbackHeading.textContent = state.streak >= 3 ? `Correct! ${state.streak} in a row!` : 'Correct!';
      const bonusParts = [];
      if (pointsInfo.speedBonus > 0) bonusParts.push(`+${pointsInfo.speedBonus} speed`);
      if (pointsInfo.streakBonus > 0) bonusParts.push(`+${pointsInfo.streakBonus} streak`);
      els.feedbackPoints.textContent = bonusParts.length
        ? `+${pointsInfo.total} pts (${bonusParts.join(', ')})`
        : `+${pointsInfo.total} pts`;
    } else if (state.mode === 'survival') {
      els.feedbackHeading.textContent = timedOut
        ? "Time's Up — Run Over!"
        : 'Wrong Answer — Run Over!';
      els.feedbackPoints.textContent = `Survived ${state.correctCount}`;
    } else {
      els.feedbackHeading.textContent = timedOut ? "Time's Up!" : 'Not quite right';
      els.feedbackPoints.textContent = '+0 pts';
    }

    els.feedbackExplanation.textContent = q.explanation || 'Keep going!';
    if (q.sourceUrl && /^https:\/\//i.test(q.sourceUrl)) {
      els.feedbackSourceLink.href = q.sourceUrl;
      els.feedbackSourceLink.textContent = `Read source on ${q.source || 'Web'} ↗`;
      els.feedbackSourceLink.classList.remove('hidden');
    } else {
      els.feedbackSourceLink.classList.add('hidden');
    }
    const isLastStep = state.runEnded || (state.mode !== 'survival' && state.questionNumber >= state.totalPlanned);
    els.nextBtnLabel.textContent = isLastStep ? 'See Final Results' : 'Next Question';
    els.nextQuestionBtn.focus({ preventScroll: true });
  }

  function advanceAfterFeedback() {
    if (!state.answered) return;
    Sound.playClick();
    if (state.runEnded || (state.mode !== 'survival' && state.questionNumber >= state.totalPlanned)) {
      finishQuiz();
    } else {
      loadNextQuestion();
    }
  }

  function getRank(mode, correct, accuracy) {
    if (mode === 'survival') {
      if (correct >= 20) return { badge: 'Unstoppable Legend', title: 'Phenomenal Survival Run!' };
      if (correct >= 12) return { badge: 'Trivia Grandmaster', title: 'Incredible Streak!' };
      if (correct >= 7) return { badge: 'Trivia Ace', title: 'Strong Survival Run!' };
      if (correct >= 3) return { badge: 'Sharp Mind', title: 'Solid Effort!' };
      return { badge: 'Challenger', title: 'Ready for a Rematch?' };
    }
    if (accuracy >= 90) return { badge: 'Trivia Grandmaster', title: 'Outstanding Mastery!' };
    if (accuracy >= 75) return { badge: 'Trivia Ace', title: 'Great Job!' };
    if (accuracy >= 50) return { badge: 'Sharp Mind', title: 'Solid Performance!' };
    return { badge: 'Curious Explorer', title: 'Keep Practicing!' };
  }

  function finishQuiz() {
    stopTimer();
    const totalAttempted = state.history.length;
    const accuracy = totalAttempted > 0 ? Math.round((state.correctCount / totalAttempted) * 100) : 0;
    const avgSecNum = totalAttempted > 0 ? state.totalTimeSpentMs / totalAttempted / 1000 : 0;
    const avgSec = avgSecNum.toFixed(1);
    const catKey = state.mode === 'daily' ? 'all' : state.category;
    const isPersonalBest = Storage.isNewPersonalBest(catKey, state.score);
    const rank = getRank(state.mode, state.correctCount, accuracy);

    // Persist lifetime stats & check achievements
    const { newlyUnlocked } = Storage.recordRunStats({
      mode: state.mode,
      category: catKey,
      history: state.history,
      score: state.score,
      correct: state.correctCount,
      bestStreak: state.bestStreak,
      avgTimeSec: avgSecNum,
      todayKey: getTodayKey(),
    });
    notifyNewAchievements(newlyUnlocked);

    els.newRecordBanner.classList.toggle('hidden', !isPersonalBest);
    els.resultsRankBadge.textContent = rank.badge;
    els.resultsTitle.textContent = rank.title;

    if (state.mode === 'survival') {
      els.resultsPrimaryMetric.textContent = String(state.correctCount);
      els.resultsPrimaryLabel.textContent = 'Survived';
      els.resultsSubtitle.textContent = state.correctCount === 1
        ? 'You survived 1 question before your streak ended.'
        : `You survived ${state.correctCount} newest questions in a row before your run ended.`;
      els.resCorrect.textContent = `${state.correctCount} survived`;
    } else {
      els.resultsPrimaryMetric.textContent = `${accuracy}%`;
      els.resultsPrimaryLabel.textContent = 'Accuracy';
      els.resultsSubtitle.textContent = `You answered ${state.correctCount} out of ${totalAttempted} questions correctly.`;
      els.resCorrect.textContent = `${state.correctCount} / ${totalAttempted}`;
    }

    els.resScore.textContent = state.score.toLocaleString();
    els.resStreak.textContent = `${state.bestStreak}x`;
    els.resAvgTime.textContent = `${avgSec}s`;

    const gaugeFraction = state.mode === 'survival'
      ? Math.min(1, state.correctCount / 15)
      : accuracy / 100;
    els.gaugeFg.style.strokeDashoffset = String(GAUGE_CIRCUMFERENCE);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.gaugeFg.style.strokeDashoffset = String(GAUGE_CIRCUMFERENCE * (1 - gaugeFraction));
      });
    });

    els.playerNameInput.value = state.user
      ? getUserDisplayLabel(state.user)
      : (Storage.getPrefs().playerName || '');
    els.saveScoreBtn.disabled = false;
    els.saveScoreBtn.textContent = 'Save to Leaderboard';
    els.saveScoreStatus.classList.add('hidden');
    els.saveScoreStatus.textContent = '';

    renderReviewList();
    switchArenaSubView('results');

    const shouldCelebrate = isPersonalBest
      || (state.mode === 'survival' && state.correctCount >= 5)
      || (state.mode !== 'survival' && accuracy >= 70);
    if (shouldCelebrate) {
      Sound.playFanfare();
      Confetti.launch(els.confettiCanvas);
    }
  }

  function renderReviewList() {
    els.reviewCountBadge.textContent = `${state.history.length} question${state.history.length === 1 ? '' : 's'}`;
    els.reviewList.innerHTML = '';

    state.history.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = `review-item ${item.isCorrect ? 'review-correct' : 'review-wrong'}`;

      const head = document.createElement('div');
      head.className = 'review-item-head';
      const metaLeft = document.createElement('span');
      const catLabel = item.category === 'custom' ? 'Custom' : getCategoryById(item.category).shortName;
      metaLeft.textContent = `Q${idx + 1} • ${catLabel} • ${capitalize(item.difficulty)}`;
      const statusPill = document.createElement('span');
      statusPill.className = 'review-status-pill';
      statusPill.textContent = item.isCorrect
        ? `Correct (+${item.points})`
        : item.timedOut
          ? 'Timed Out'
          : 'Incorrect';
      head.append(metaLeft, statusPill);

      const qEl = document.createElement('p');
      qEl.className = 'review-q';
      qEl.textContent = item.question;

      const ansRow = document.createElement('div');
      ansRow.className = 'review-answers';

      const yourAns = document.createElement('span');
      yourAns.innerHTML = '<strong>Your answer:</strong> ';
      yourAns.appendChild(document.createTextNode(
        item.timedOut ? 'No answer (time expired)' : item.options[item.selectedIndex]
      ));
      ansRow.appendChild(yourAns);

      if (!item.isCorrect) {
        const rightAns = document.createElement('span');
        rightAns.innerHTML = '<strong>Correct:</strong> ';
        rightAns.appendChild(document.createTextNode(item.options[item.correctIndex]));
        ansRow.appendChild(rightAns);
      }

      const expEl = document.createElement('p');
      expEl.className = 'review-exp';
      expEl.textContent = item.explanation;

      card.append(head, qEl, ansRow, expEl);
      els.reviewList.appendChild(card);
    });
  }

  function handleSaveScore(e) {
    e.preventDefault();
    if (state.scoreSavedForRun) return;

    const name = els.playerNameInput.value.trim() || getUserDisplayLabel(state.user);
    Storage.savePrefs({ playerName: name });
    const customPack = getActiveCustomPack();
    const totalAttempted = state.history.length;
    const accuracy = totalAttempted > 0 ? Math.round((state.correctCount / totalAttempted) * 100) : 0;

    Storage.addHighScore({
      name,
      mode: state.mode,
      score: state.score,
      correct: state.correctCount,
      total: totalAttempted,
      accuracy,
      streak: state.bestStreak,
      category: state.mode === 'daily' ? 'all' : state.category,
      categoryLabel: customPack ? customPack.title : '',
      difficulty: state.mode === 'daily' || customPack ? 'all' : state.difficulty,
    });

    state.scoreSavedForRun = true;
    els.saveScoreBtn.disabled = true;
    els.saveScoreBtn.textContent = 'Saved!';
    els.saveScoreStatus.textContent = `Saved "${name}" to the Leaderboard.`;
    els.saveScoreStatus.classList.remove('hidden');
    Sound.playCorrect();
    showToast('Score Saved!', `${state.score.toLocaleString()} pts recorded for ${name}.`, 'success');
  }

  // ======================== PAGE 3: CATEGORIES EXPLORER ========================
  function renderCategoriesExplorer() {
    const query = state.categorySearch.trim().toLowerCase();
    const stats = Storage.getStats();
    els.categoriesExplorerGrid.innerHTML = '';

    const filteredCats = CATEGORIES.filter((c) => {
      if (!query) return true;
      return c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query);
    });

    if (filteredCats.length === 0) {
      els.categoriesExplorerGrid.innerHTML = `<div class="empty-state">No built-in categories match "${query}".</div>`;
    } else {
      filteredCats.forEach((cat) => {
        const total = countQuestions(cat.id, 'all', state.webFactsEnabled);
        const easy = countQuestions(cat.id, 'easy', state.webFactsEnabled);
        const med = countQuestions(cat.id, 'medium', state.webFactsEnabled);
        const hard = countQuestions(cat.id, 'hard', state.webFactsEnabled);
        const best = Storage.getBestScoreForCategory(cat.id);
        const catStat = stats.categoryStats[cat.id];
        const acc = catStat && catStat.answered > 0
          ? `${Math.round((catStat.correct / catStat.answered) * 100)}% acc`
          : 'Not played yet';

        const card = document.createElement('article');
        card.className = 'explorer-card';

        card.innerHTML = `
          <div class="explorer-card-head">
            <span class="cat-icon-box" style="background:${cat.accent}" aria-hidden="true">${CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.sparkles}</span>
            <span class="muted-chip">${total} Questions</span>
          </div>
          <h3>${cat.name}</h3>
          <p>${cat.description}</p>
          <div class="diff-chips-row">
            <span class="mini-pill">Easy: ${easy}</span>
            <span class="mini-pill">Medium: ${med}</span>
            <span class="mini-pill">Hard: ${hard}</span>
          </div>
          <div class="explorer-card-metrics">
            <span>${best ? `Best: ${best.score} pts` : 'No record yet'}</span>
            <span>${cat.id === 'all' ? 'All subjects' : acc}</span>
          </div>
          <div class="explorer-card-btns">
            <button type="button" class="btn btn-primary btn-sm" data-act="survival">Until You Lose</button>
            <button type="button" class="btn btn-outline btn-sm" data-act="classic">Classic 10</button>
          </div>
        `;

        card.querySelector('[data-act="survival"]').addEventListener('click', () => {
          launchQuickRun({ mode: 'survival', category: cat.id });
        });
        card.querySelector('[data-act="classic"]').addEventListener('click', () => {
          state.questionCount = 10;
          launchQuickRun({ mode: 'classic', category: cat.id });
        });

        els.categoriesExplorerGrid.appendChild(card);
      });
    }

    // Custom packs grid
    const customPacks = Storage.getCustomQuizzes().filter((p) => {
      if (!query) return true;
      return p.title.toLowerCase().includes(query) || (p.description || '').toLowerCase().includes(query);
    });
    els.categoriesCustomGrid.innerHTML = '';

    if (customPacks.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'panel-card empty-state';
      empty.style.gridColumn = '1 / -1';
      empty.innerHTML = `<p><strong>No custom quiz packs yet.</strong></p><p>Head to the Quiz Studio to craft your own trivia pack and play it here.</p>`;
      els.categoriesCustomGrid.appendChild(empty);
      return;
    }

    customPacks.forEach((pack) => {
      const card = document.createElement('article');
      card.className = 'explorer-card';

      const head = document.createElement('div');
      head.className = 'explorer-card-head';
      head.innerHTML = `<span class="cat-icon-box" style="background:#7c3aed" aria-hidden="true">${CATEGORY_ICONS.custom}</span><span class="muted-chip">${pack.questions.length} Qs</span>`;

      const title = document.createElement('h3');
      title.textContent = pack.title;

      const desc = document.createElement('p');
      desc.textContent = pack.description || 'Custom trivia pack';

      const btns = document.createElement('div');
      btns.className = 'explorer-card-btns';

      const survBtn = document.createElement('button');
      survBtn.type = 'button';
      survBtn.className = 'btn btn-primary btn-sm';
      survBtn.textContent = 'Until You Lose';
      survBtn.addEventListener('click', () => launchQuickRun({ mode: 'survival', customQuizId: pack.id }));

      const classicBtn = document.createElement('button');
      classicBtn.type = 'button';
      classicBtn.className = 'btn btn-outline btn-sm';
      classicBtn.textContent = 'Play Classic';
      classicBtn.addEventListener('click', () => {
        state.questionCount = Math.min(15, pack.questions.length);
        launchQuickRun({ mode: 'classic', customQuizId: pack.id });
      });

      btns.append(survBtn, classicBtn);
      card.append(head, title, desc, btns);
      els.categoriesCustomGrid.appendChild(card);
    });
  }

  // ======================== PAGE 4: CREATE QUIZ STUDIO ========================
  function renderStudioPage() {
    renderDraftList();
    renderSavedPacksList();
  }

  function renderDraftList() {
    const list = state.draftQuestions;
    els.draftCountBadge.textContent = `${list.length} question${list.length === 1 ? '' : 's'}`;
    els.saveCustomPackBtn.disabled = list.length === 0;
    els.saveCustomPackBtn.textContent = state.draftId ? 'Update Quiz Pack' : 'Save Quiz Pack';
    els.draftQuestionsList.innerHTML = '';

    if (list.length === 0) {
      els.draftQuestionsList.innerHTML = `<div class="empty-state">Add at least 1 question on the left to create a playable pack.</div>`;
      return;
    }

    list.forEach((q, idx) => {
      const row = document.createElement('div');
      row.className = 'draft-item';

      const top = document.createElement('div');
      top.className = 'draft-item-top';

      const title = document.createElement('div');
      title.className = 'draft-q-title';
      title.textContent = `${idx + 1}. ${q.question}`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-ghost btn-sm';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        state.draftQuestions.splice(idx, 1);
        renderDraftList();
      });

      top.append(title, delBtn);

      const meta = document.createElement('div');
      meta.className = 'draft-q-meta';
      meta.textContent = `Answer: ${q.options[q.correctIndex]} • ${capitalize(q.difficulty)}`;

      row.append(top, meta);
      els.draftQuestionsList.appendChild(row);
    });
  }

  function renderSavedPacksList() {
    const packs = Storage.getCustomQuizzes();
    els.savedPacksCount.textContent = `${packs.length} pack${packs.length === 1 ? '' : 's'}`;
    els.savedPacksList.innerHTML = '';

    if (packs.length === 0) {
      els.savedPacksList.innerHTML = `<div class="empty-state">No saved custom packs yet.</div>`;
      return;
    }

    packs.forEach((pack) => {
      const card = document.createElement('div');
      card.className = 'saved-pack-item';

      const top = document.createElement('div');
      top.className = 'saved-pack-top';

      const title = document.createElement('div');
      title.className = 'saved-pack-title';
      title.textContent = pack.title;

      const countChip = document.createElement('span');
      countChip.className = 'muted-chip';
      countChip.textContent = `${pack.questions.length} Qs`;

      top.append(title, countChip);

      const meta = document.createElement('div');
      meta.className = 'saved-pack-meta';
      meta.textContent = pack.description || 'Custom trivia pack';

      const actions = document.createElement('div');
      actions.className = 'saved-pack-actions';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'btn btn-primary btn-sm';
      playBtn.textContent = 'Play Survival';
      playBtn.addEventListener('click', () => launchQuickRun({ mode: 'survival', customQuizId: pack.id }));

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-outline btn-sm';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => {
        state.draftId = pack.id;
        els.customPackTitle.value = pack.title;
        els.customPackDesc.value = pack.description || '';
        state.draftQuestions = pack.questions.map((q) => ({ ...q, options: q.options.slice() }));
        renderDraftList();
        showToast('Editing Pack', `Loaded "${pack.title}" into the composer.`);
      });

      const exportBtn = document.createElement('button');
      exportBtn.type = 'button';
      exportBtn.className = 'btn btn-outline btn-sm';
      exportBtn.textContent = 'Export';
      exportBtn.addEventListener('click', () => exportCustomPackJson(pack));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-ghost btn-sm';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        if (!window.confirm(`Delete custom pack "${pack.title}"?`)) return;
        Storage.deleteCustomQuiz(pack.id);
        if (state.draftId === pack.id) resetDraft();
        renderSavedPacksList();
        showToast('Pack Deleted', `"${pack.title}" was removed.`);
      });

      actions.append(playBtn, editBtn, exportBtn, delBtn);
      card.append(top, meta, actions);
      els.savedPacksList.appendChild(card);
    });
  }

  function resetDraft() {
    state.draftId = null;
    state.draftQuestions = [];
    els.customPackTitle.value = '';
    els.customPackDesc.value = '';
    els.questionComposerForm.reset();
    renderDraftList();
  }

  function handleComposerSubmit(e) {
    e.preventDefault();
    const question = els.composerQuestion.value.trim();
    const options = [
      els.composerOpt0.value.trim(),
      els.composerOpt1.value.trim(),
      els.composerOpt2.value.trim(),
      els.composerOpt3.value.trim(),
    ];
    if (!question || options.some((o) => !o)) return;

    const checkedRadio = document.querySelector('input[name="composer-correct"]:checked');
    const correctIndex = checkedRadio ? Number(checkedRadio.value) : 0;

    state.draftQuestions.push({
      id: `cq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      question,
      options,
      correctIndex,
      difficulty: els.composerDifficulty.value || 'medium',
      explanation: els.composerExplanation.value.trim() || `The correct answer is "${options[correctIndex]}".`,
    });

    Sound.playClick();
    els.questionComposerForm.reset();
    els.composerDifficulty.value = 'medium';
    renderDraftList();
  }

  function handleSaveCustomPack() {
    if (state.draftQuestions.length === 0) return;
    const title = els.customPackTitle.value.trim() || 'My Custom Quiz';
    const description = els.customPackDesc.value.trim() || `${state.draftQuestions.length}-question custom trivia pack`;

    const { record, newlyUnlocked } = Storage.saveCustomQuiz({
      id: state.draftId,
      title,
      description,
      questions: state.draftQuestions,
    });

    Sound.playCorrect();
    notifyNewAchievements(newlyUnlocked);
    showToast('Quiz Pack Saved!', `"${record.title}" is ready to play in Until You Lose or Classic mode.`, 'success');
    resetDraft();
    renderSavedPacksList();
  }

  function exportCustomPackJson(pack) {
    const payload = JSON.stringify(pack, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeSlug = pack.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom-quiz';
    a.href = url;
    a.download = `${safeSlug}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleImportQuizFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
          throw new Error('Invalid format');
        }
        const sanitized = parsed.questions.filter(
          (q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length === 4
        ).map((q, idx) => ({
          id: q.id || `imp-${Date.now()}-${idx}`,
          question: q.question.trim(),
          options: q.options.map((o) => String(o).trim()),
          correctIndex: Number(q.correctIndex) >= 0 && Number(q.correctIndex) <= 3 ? Number(q.correctIndex) : 0,
          difficulty: ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'medium',
          explanation: typeof q.explanation === 'string' ? q.explanation : '',
        }));
        if (sanitized.length === 0) throw new Error('No valid questions');

        const { record, newlyUnlocked } = Storage.saveCustomQuiz({
          title: parsed.title || file.name.replace(/\.json$/i, ''),
          description: parsed.description || 'Imported custom quiz pack',
          questions: sanitized,
        });
        notifyNewAchievements(newlyUnlocked);
        renderSavedPacksList();
        showToast('Pack Imported!', `Loaded "${record.title}" (${sanitized.length} questions).`, 'success');
      } catch {
        showToast('Import Failed', 'Please select a valid TriviaPulse JSON quiz pack file.', 'warning');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  }

  // ======================== PAGE 5: LEADERBOARD & STATS ========================
  function renderLeaderboardPage() {
    const stats = Storage.getStats();
    const overallAcc = stats.totalAnswered > 0
      ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
      : 0;

    els.profileGames.textContent = String(stats.gamesPlayed);
    els.profileAccuracy.textContent = `${overallAcc}%`;
    els.profileBestStreak.textContent = String(stats.bestSurvivalStreak);
    els.profileHighScore.textContent = stats.highestScore.toLocaleString();

    renderLeaderboardList();
    renderCategoryMastery(stats);
    renderAchievements(stats);
  }

  function renderLeaderboardList() {
    const allScores = Storage.getHighScores();
    const filtered = allScores.filter((item) => {
      const modeVal = item.mode || 'survival';
      const matchMode = state.lbMode === 'all' || modeVal === state.lbMode;
      const matchCat = state.lbCategory === 'all-filter' || item.category === state.lbCategory;
      return matchMode && matchCat;
    });

    // Podium for top 3
    els.lbPodium.innerHTML = '';
    if (filtered.length > 0) {
      els.lbPodium.classList.remove('hidden');
      filtered.slice(0, 3).forEach((entry, idx) => {
        const card = document.createElement('div');
        card.className = `podium-card podium-${idx + 1}`;

        const medal = document.createElement('div');
        medal.className = 'podium-medal';
        medal.textContent = `#${idx + 1}`;

        const name = document.createElement('div');
        name.className = 'podium-name';
        name.textContent = entry.name;

        const score = document.createElement('div');
        score.className = 'podium-score';
        score.textContent = `${entry.score.toLocaleString()} pts`;

        const meta = document.createElement('div');
        meta.className = 'podium-meta';
        const isSurvival = (entry.mode || 'survival') === 'survival';
        meta.textContent = isSurvival
          ? `Until You Lose • ${entry.correct} survived`
          : `${capitalize(entry.mode)} • ${entry.accuracy}% accuracy`;

        card.append(medal, name, score, meta);
        els.lbPodium.appendChild(card);
      });
    } else {
      els.lbPodium.classList.add('hidden');
    }

    // Full list
    els.leaderboardBody.innerHTML = '';
    if (filtered.length === 0) {
      els.leaderboardBody.innerHTML = `<div class="empty-state"><p><strong>No scores recorded for this filter yet.</strong></p><p>Play a run in the Arena and save your name to claim the #1 spot!</p></div>`;
      return;
    }

    filtered.slice(0, 25).forEach((entry, index) => {
      const row = document.createElement('div');
      row.className = 'lb-row';

      const rank = document.createElement('div');
      rank.className = `lb-rank${index < 3 ? ` rank-${index + 1}` : ''}`;
      rank.textContent = `#${index + 1}`;

      const main = document.createElement('div');
      main.className = 'lb-main';

      const nameRow = document.createElement('div');
      nameRow.className = 'lb-name-row';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'lb-name';
      nameSpan.textContent = entry.name;

      const modeVal = entry.mode || 'survival';
      const modeTag = document.createElement('span');
      modeTag.className = `lb-mode-tag ${modeVal}`;
      modeTag.textContent = modeVal === 'survival' ? 'Until You Lose' : modeVal === 'daily' ? 'Daily' : 'Classic';

      nameRow.append(nameSpan, modeTag);

      const meta = document.createElement('div');
      meta.className = 'lb-meta';
      const catName = entry.categoryLabel
        || (entry.category === 'custom' ? 'Custom Pack' : getCategoryById(entry.category).shortName);
      const diffName = entry.difficulty === 'all' ? 'All' : capitalize(entry.difficulty);
      meta.textContent = `${catName} • ${diffName} • ${formatDate(entry.date)}`;

      main.append(nameRow, meta);

      const scoreCol = document.createElement('div');
      scoreCol.className = 'lb-score-col';

      const scoreVal = document.createElement('div');
      scoreVal.className = 'lb-score';
      scoreVal.textContent = `${entry.score.toLocaleString()} pts`;

      const scoreSub = document.createElement('div');
      scoreSub.className = 'lb-sub';
      scoreSub.textContent = modeVal === 'survival'
        ? `${entry.correct} survived`
        : `${entry.correct}/${entry.total} (${entry.accuracy}%)`;

      scoreCol.append(scoreVal, scoreSub);
      row.append(rank, main, scoreCol);
      els.leaderboardBody.appendChild(row);
    });
  }

  function renderCategoryMastery(stats) {
    els.categoryMasteryList.innerHTML = '';
    const subjectCats = CATEGORIES.filter((c) => c.id !== 'all');

    subjectCats.forEach((cat) => {
      const s = stats.categoryStats[cat.id] || { answered: 0, correct: 0 };
      const pct = s.answered > 0 ? Math.round((s.correct / s.answered) * 100) : 0;

      const row = document.createElement('div');
      row.className = 'mastery-row';
      row.innerHTML = `
        <div class="mastery-row-head">
          <span>${cat.name}</span>
          <span>${s.answered > 0 ? `${pct}% (${s.correct}/${s.answered})` : 'No plays yet'}</span>
        </div>
        <div class="mastery-bar-track">
          <div class="mastery-bar-fill" style="width:${pct}%; background:${cat.accent}"></div>
        </div>
      `;
      els.categoryMasteryList.appendChild(row);
    });
  }

  function renderAchievements(stats) {
    const unlockedSet = new Set(stats.achievements);
    els.achievementsProgressChip.textContent = `${unlockedSet.size} / ${Storage.ACHIEVEMENTS.length} unlocked`;
    els.achievementsGrid.innerHTML = '';

    Storage.ACHIEVEMENTS.forEach((badge) => {
      const unlocked = unlockedSet.has(badge.id);
      const card = document.createElement('div');
      card.className = `badge-card${unlocked ? ' unlocked' : ''}`;
      card.innerHTML = `
        <span class="badge-icon" aria-hidden="true">${BADGE_ICONS[badge.icon] || BADGE_ICONS.star}</span>
        <div>
          <div class="badge-title">${badge.title}</div>
          <div class="badge-desc">${badge.desc}</div>
        </div>
      `;
      els.achievementsGrid.appendChild(card);
    });
  }

  // ======================== EVENT BINDINGS ========================
  function bindEvents() {
    // Navigation links (header, mobile drawer, footer, inline CTAs)
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        Sound.playClick();
        navigateTo(link.dataset.nav);
      });
    });

    // Hashchange support (browser back/forward)
    window.addEventListener('hashchange', () => {
      const rawHash = window.location.hash.replace('#', '') || 'home';
      const hashPage = resolvePageTarget(rawHash);
      if (hashPage !== state.activePage) {
        navigateTo(hashPage, { skipConfirm: true });
      }
    });

    // Mobile drawer toggle
    els.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !els.mobileNavDrawer.classList.contains('hidden');
      els.mobileNavDrawer.classList.toggle('hidden', isOpen);
      els.mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    // Theme, Sound & Settings Switches
    els.themeToggleBtn.addEventListener('click', () => {
      Sound.playClick();
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    els.settingsThemeSwitch.addEventListener('click', () => {
      Sound.playClick();
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    els.accountThemeSwitch.addEventListener('click', () => {
      Sound.playClick();
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    els.soundToggleBtn.addEventListener('click', () => {
      applySound(!state.soundEnabled);
      if (state.soundEnabled) Sound.playClick();
    });

    els.settingsSoundSwitch.addEventListener('click', () => {
      applySound(!state.soundEnabled);
      if (state.soundEnabled) Sound.playClick();
    });

    els.settingsTimerSwitch.addEventListener('click', () => {
      Sound.playClick();
      applyTimerPref(!state.timerEnabled);
      if (state.activePage === 'play' && state.arenaSubView === 'setup') {
        syncArenaSetupControls();
      }
    });

    els.settingsWebfactsSwitch.addEventListener('click', () => {
      Sound.playClick();
      applyWebFactsPref(!state.webFactsEnabled);
    });

    els.refreshWebFactsBtn.addEventListener('click', () => {
      Sound.playClick();
      if (!state.webFactsEnabled) applyWebFactsPref(true);
      loadWebFacts(true);
    });

    els.settingsRefreshWebBtn.addEventListener('click', () => {
      Sound.playClick();
      if (!state.webFactsEnabled) applyWebFactsPref(true);
      loadWebFacts(true);
    });

    els.playWebFactsBtn.addEventListener('click', () => {
      launchQuickRun({ mode: 'survival', category: 'all', webOnly: true });
    });

    // Quick Play CTA buttons
    els.navQuickPlayBtn.addEventListener('click', () => launchQuickRun({ mode: 'survival', category: 'all' }));
    els.heroPlaySurvivalBtn.addEventListener('click', () => launchQuickRun({ mode: 'survival', category: 'all' }));
    els.heroDailyBtn.addEventListener('click', () => launchQuickRun({ mode: 'daily' }));
    els.cardDailyStartBtn.addEventListener('click', () => launchQuickRun({ mode: 'daily' }));

    document.querySelectorAll('[data-launch-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.launchMode;
        navigateTo('play', { arenaSubView: 'setup' });
      });
    });

    document.querySelectorAll('[data-quick-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        launchQuickRun({ mode: 'survival', category: btn.dataset.quickCat });
      });
    });

    // Arena Setup Controls
    els.modeCards.forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.playClick();
        state.mode = btn.dataset.mode;
        Storage.savePrefs({ mode: state.mode });
        syncArenaSetupControls();
      });
    });

    els.difficultyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.playClick();
        state.difficulty = btn.dataset.difficulty;
        Storage.savePrefs({ difficulty: state.difficulty });
        syncArenaSetupControls();
      });
    });

    els.countBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.playClick();
        state.questionCount = Number(btn.dataset.count);
        Storage.savePrefs({ questionCount: state.questionCount });
        syncArenaSetupControls();
      });
    });

    els.timerToggleBtn.addEventListener('click', () => {
      Sound.playClick();
      applyTimerPref(!state.timerEnabled);
      syncArenaSetupControls();
    });

    els.startQuizBtn.addEventListener('click', () => {
      state.webOnlyRun = false;
      startQuiz();
    });

    // Arena Active Quiz & Results
    els.quitQuizBtn.addEventListener('click', () => {
      if (!canLeaveActiveQuiz()) return;
      stopTimer();
      state.webOnlyRun = false;
      switchArenaSubView('setup');
      syncArenaSetupControls();
    });

    els.nextQuestionBtn.addEventListener('click', advanceAfterFeedback);
    els.saveScoreForm.addEventListener('submit', handleSaveScore);
    els.playAgainBtn.addEventListener('click', startQuiz);
    els.changeSetupBtn.addEventListener('click', () => {
      Sound.playClick();
      state.webOnlyRun = false;
      switchArenaSubView('setup');
      syncArenaSetupControls();
    });

    // Categories Explorer search
    els.categorySearchInput.addEventListener('input', () => {
      state.categorySearch = els.categorySearchInput.value;
      renderCategoriesExplorer();
    });

    // Studio Events
    els.questionComposerForm.addEventListener('submit', handleComposerSubmit);
    els.saveCustomPackBtn.addEventListener('click', handleSaveCustomPack);
    els.resetDraftBtn.addEventListener('click', () => {
      Sound.playClick();
      resetDraft();
    });
    els.importQuizFile.addEventListener('change', handleImportQuizFile);

    // Leaderboard Events
    els.lbModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lbMode = btn.dataset.lbMode;
        els.lbModeBtns.forEach((b) => b.classList.toggle('selected', b === btn));
        renderLeaderboardList();
      });
    });

    els.lbCategoryFilter.addEventListener('change', () => {
      state.lbCategory = els.lbCategoryFilter.value;
      renderLeaderboardList();
    });

    els.lbClearScoresBtn.addEventListener('click', () => {
      if (Storage.getHighScores().length === 0) return;
      if (!window.confirm('Clear all saved high scores from this browser?')) return;
      Storage.clearHighScores();
      renderLeaderboardPage();
      showToast('Leaderboard Cleared', 'All high scores were removed.');
    });

    // About Reset All
    els.resetAllDataBtn.addEventListener('click', () => {
      if (!window.confirm('Reset ALL high scores, stats, achievements, and custom quiz packs?')) return;
      Storage.resetAllData();
      resetDraft();
      renderHomePage();
      showToast('Data Reset', 'All local scores, stats, and custom packs were cleared.', 'warning');
    });

    // Auth & Account Modal Events
    els.authOpenBtn.addEventListener('click', openAuthModal);
    els.authUserBtn.addEventListener('click', openAccountModal);
    els.mobileAuthBtn.addEventListener('click', () => {
      els.mobileNavDrawer.classList.add('hidden');
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      if (state.user) openAccountModal();
      else openAuthModal();
    });

    els.closeAuthModalBtn.addEventListener('click', closeAuthModal);
    els.continueGuestBtn.addEventListener('click', closeAuthModal);
    els.authModal.addEventListener('click', (e) => {
      if (e.target === els.authModal) closeAuthModal();
    });

    els.googleClientidForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAuthAlert();
      try {
        window.QuizGoogleConfig.saveOverrideClientId(els.googleClientidInput.value);
        if (window.QuizAuth) {
          await window.QuizAuth.reinitialize();
        }
        syncGoogleModalState();
        showAuthAlert('Google Client ID saved! Click "Continue with Google" below.', 'success');
        showToast('Google Sign-In Ready', 'Google Client ID connected.', 'success');
      } catch (err) {
        showAuthAlert(err.message || 'Invalid Google Client ID.');
      }
    });

    els.googleClientidClearBtn.addEventListener('click', async () => {
      window.QuizGoogleConfig.clearOverrideClientId();
      els.googleClientidInput.value = '';
      if (window.QuizAuth) {
        await window.QuizAuth.reinitialize();
      }
      syncGoogleModalState();
      showAuthAlert('Cleared browser Google Client ID override.', 'success');
    });

    els.closeAccountModalBtn.addEventListener('click', closeAccountModal);
    els.accountModal.addEventListener('click', (e) => {
      if (e.target === els.accountModal) closeAccountModal();
    });

    els.accountRenameForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!window.QuizAuth || !state.user) return;
      const newName = els.accountNameInput.value.trim();
      if (!newName) return;
      try {
        window.QuizAuth.updateDisplayName(newName);
        showToast('Name Updated', `Display name set to "${newName}".`, 'success');
      } catch (err) {
        showToast('Update Failed', err.message || 'Could not update name.', 'warning');
      }
    });

    els.accountGotoStatsBtn.addEventListener('click', () => {
      closeAccountModal();
      navigateTo('leaderboard');
    });

    els.accountSignoutBtn.addEventListener('click', () => {
      if (!window.QuizAuth) return;
      window.QuizAuth.signOutUser();
      closeAccountModal();
      showToast('Signed Out', 'You are now playing as a Guest.');
    });

    // Keyboard shortcuts during Quiz & Modals
    document.addEventListener('keydown', (e) => {
      const authOpen = !els.authModal.classList.contains('hidden');
      const accountOpen = !els.accountModal.classList.contains('hidden');
      if (authOpen || accountOpen) {
        if (e.key === 'Escape') {
          closeAuthModal();
          closeAccountModal();
        }
        return;
      }

      if (state.activePage !== 'play' || state.arenaSubView !== 'quiz') return;
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      if (!state.answered) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined && state.currentQuestion && idx < state.currentQuestion.options.length) {
          e.preventDefault();
          handleAnswer(idx);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advanceAfterFeedback();
      }
    });
  }

  // ======================== INIT ========================
  function init() {
    applyTheme(state.theme);
    applySound(state.soundEnabled);
    applyTimerPref(state.timerEnabled);
    applyWebFactsPref(state.webFactsEnabled);
    bindEvents();

    if (window.QuizAuth) {
      connectAuth();
    } else {
      window.addEventListener('quizauth:ready', connectAuth, { once: true });
    }

    const initialHash = window.location.hash.replace('#', '');
    navigateTo(resolvePageTarget(initialHash), { skipConfirm: true });

    loadWebFacts(false);
  }

  init();
})();
