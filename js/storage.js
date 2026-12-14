/**
 * Persistent storage manager using localStorage with safe fallback.
 * Stores high scores, player lifetime stats, unlocked achievements, custom quizzes, and preferences.
 */
window.QuizStorage = (() => {
  const KEYS = {
    SCORES: 'triviapulse_high_scores_v2',
    PREFS: 'triviapulse_prefs_v2',
    STATS: 'triviapulse_stats_v2',
    CUSTOM: 'triviapulse_custom_quizzes_v2',
  };

  const DEFAULT_PREFS = {
    theme: 'light',
    soundEnabled: true,
    timerEnabled: true,
    webFactsEnabled: true,
    mode: 'survival',
    category: 'all',
    difficulty: 'all',
    questionCount: 10,
    playerName: '',
  };

  const DEFAULT_STATS = {
    gamesPlayed: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    bestSurvivalStreak: 0,
    highestScore: 0,
    dailyCompletedDates: [],
    categoriesPlayed: [],
    categoryStats: {}, // { [catId]: { answered, correct } }
    achievements: [],  // array of achievement IDs
  };

  const ACHIEVEMENTS = [
    {
      id: 'first_run',
      title: 'First Steps',
      desc: 'Complete your very first quiz run.',
      icon: 'flag',
    },
    {
      id: 'survivor_5',
      title: 'Streak Igniter',
      desc: 'Survive 5 questions in a row in Until You Lose mode.',
      icon: 'flame',
    },
    {
      id: 'survivor_12',
      title: 'Unstoppable',
      desc: 'Survive 12+ questions in a single Until You Lose run.',
      icon: 'crown',
    },
    {
      id: 'perfectionist',
      title: 'Flawless Victory',
      desc: 'Score 100% accuracy in a Classic or Daily quiz.',
      icon: 'star',
    },
    {
      id: 'speed_demon',
      title: 'Speed Demon',
      desc: 'Finish a run of 5+ questions averaging under 4.5s per question.',
      icon: 'zap',
    },
    {
      id: 'explorer',
      title: 'World Explorer',
      desc: 'Play at least 4 different trivia categories.',
      icon: 'compass',
    },
    {
      id: 'daily_hero',
      title: 'Daily Challenger',
      desc: 'Complete a Daily Challenge run.',
      icon: 'calendar',
    },
    {
      id: 'quiz_creator',
      title: 'Quiz Architect',
      desc: 'Create and save your own custom quiz pack.',
      icon: 'pen',
    },
  ];

  function safeRead(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }

  let activeUid = null;

  function statsKey(uid = activeUid) {
    return uid ? `${KEYS.STATS}_${uid}` : KEYS.STATS;
  }

  function customKey(uid = activeUid) {
    return uid ? `${KEYS.CUSTOM}_${uid}` : KEYS.CUSTOM;
  }

  function setActiveAccount(uid) {
    const nextUid = typeof uid === 'string' && uid.trim() ? uid.trim() : null;
    if (nextUid && nextUid !== activeUid) {
      // On first sign-in for a Google user, migrate any existing Guest stats/custom packs if user has none yet
      try {
        if (!window.localStorage.getItem(statsKey(nextUid))) {
          const guestStats = window.localStorage.getItem(KEYS.STATS);
          if (guestStats) {
            window.localStorage.setItem(statsKey(nextUid), guestStats);
          }
        }
        if (!window.localStorage.getItem(customKey(nextUid))) {
          const guestCustom = window.localStorage.getItem(KEYS.CUSTOM);
          if (guestCustom) {
            window.localStorage.setItem(customKey(nextUid), guestCustom);
          }
        }
      } catch {
        // Ignore storage errors
      }
    }
    activeUid = nextUid;
  }

  function getPrefs() {
    return { ...DEFAULT_PREFS, ...safeRead(KEYS.PREFS, {}) };
  }

  function savePrefs(partial) {
    const next = { ...getPrefs(), ...partial };
    safeWrite(KEYS.PREFS, next);
    return next;
  }

  function getStats() {
    const stored = safeRead(statsKey(), {});
    return {
      ...DEFAULT_STATS,
      ...stored,
      dailyCompletedDates: Array.isArray(stored.dailyCompletedDates) ? stored.dailyCompletedDates : [],
      categoriesPlayed: Array.isArray(stored.categoriesPlayed) ? stored.categoriesPlayed : [],
      categoryStats: stored.categoryStats && typeof stored.categoryStats === 'object' ? stored.categoryStats : {},
      achievements: Array.isArray(stored.achievements) ? stored.achievements : [],
    };
  }

  function saveStats(stats) {
    safeWrite(statsKey(), stats);
    return stats;
  }

  function unlockAchievements(stats, idsToCheck) {
    const newlyUnlocked = [];
    for (const id of idsToCheck) {
      if (!stats.achievements.includes(id)) {
        stats.achievements.push(id);
        const meta = ACHIEVEMENTS.find((a) => a.id === id);
        if (meta) newlyUnlocked.push(meta);
      }
    }
    return newlyUnlocked;
  }

  function recordRunStats({ mode, category, history, score, correct, bestStreak, avgTimeSec, todayKey }) {
    const stats = getStats();
    stats.gamesPlayed += 1;
    stats.totalAnswered += history.length;
    stats.totalCorrect += correct;
    if (score > stats.highestScore) stats.highestScore = score;
    if (mode === 'survival' && correct > stats.bestSurvivalStreak) {
      stats.bestSurvivalStreak = correct;
    }
    if (mode === 'daily' && todayKey && !stats.dailyCompletedDates.includes(todayKey)) {
      stats.dailyCompletedDates.push(todayKey);
    }

    // Track per-question category accuracy
    for (const item of history) {
      const c = item.category || 'custom';
      if (!stats.categoryStats[c]) {
        stats.categoryStats[c] = { answered: 0, correct: 0 };
      }
      stats.categoryStats[c].answered += 1;
      if (item.isCorrect) stats.categoryStats[c].correct += 1;
      if (c !== 'custom' && !stats.categoriesPlayed.includes(c)) {
        stats.categoriesPlayed.push(c);
      }
    }
    if (category && category !== 'all' && category !== 'custom' && !stats.categoriesPlayed.includes(category)) {
      stats.categoriesPlayed.push(category);
    }

    const candidates = ['first_run'];
    if (mode === 'survival' && correct >= 5) candidates.push('survivor_5');
    if (mode === 'survival' && correct >= 12) candidates.push('survivor_12');
    if ((mode === 'classic' || mode === 'daily') && history.length > 0 && correct === history.length) {
      candidates.push('perfectionist');
    }
    if (history.length >= 5 && avgTimeSec > 0 && avgTimeSec <= 4.5 && correct >= 3) {
      candidates.push('speed_demon');
    }
    if (stats.categoriesPlayed.length >= 4) candidates.push('explorer');
    if (mode === 'daily') candidates.push('daily_hero');

    const newlyUnlocked = unlockAchievements(stats, candidates);
    saveStats(stats);
    return { stats, newlyUnlocked };
  }

  function unlockCreatorAchievement() {
    const stats = getStats();
    const newlyUnlocked = unlockAchievements(stats, ['quiz_creator']);
    saveStats(stats);
    return newlyUnlocked;
  }

  // ======================== HIGH SCORES ========================
  function getHighScores() {
    const list = safeRead(KEYS.SCORES, []);
    return Array.isArray(list) ? list : [];
  }

  function addHighScore(entry) {
    const scores = getHighScores();
    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: (entry.name || 'Player').trim().slice(0, 24) || 'Player',
      mode: entry.mode || 'survival',
      score: Number(entry.score) || 0,
      correct: Number(entry.correct) || 0,
      total: Number(entry.total) || 0,
      accuracy: Number(entry.accuracy) || 0,
      streak: Number(entry.streak) || 0,
      category: entry.category || 'all',
      categoryLabel: entry.categoryLabel || '',
      difficulty: entry.difficulty || 'all',
      date: new Date().toISOString(),
    };

    scores.push(record);
    scores.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.correct !== a.correct) return b.correct - a.correct;
      return new Date(b.date) - new Date(a.date);
    });

    const trimmed = scores.slice(0, 60);
    safeWrite(KEYS.SCORES, trimmed);
    return record;
  }

  function getBestScoreForCategory(categoryId) {
    const scores = getHighScores().filter((s) => s.category === categoryId);
    if (scores.length === 0) return null;
    return scores.reduce((best, item) => (item.score > best.score ? item : best), scores[0]);
  }

  function isNewPersonalBest(categoryId, score) {
    if (score <= 0) return false;
    const best = getBestScoreForCategory(categoryId);
    return !best || score > best.score;
  }

  function clearHighScores() {
    safeWrite(KEYS.SCORES, []);
  }

  function resetAllData() {
    safeWrite(KEYS.SCORES, []);
    safeWrite(statsKey(), { ...DEFAULT_STATS });
    safeWrite(customKey(), []);
  }

  // ======================== CUSTOM QUIZZES ========================
  function getCustomQuizzes() {
    const list = safeRead(customKey(), []);
    return Array.isArray(list) ? list : [];
  }

  function saveCustomQuiz(quiz) {
    const list = getCustomQuizzes();
    const record = {
      id: quiz.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: (quiz.title || 'Untitled Quiz').trim().slice(0, 60),
      description: (quiz.description || 'Custom trivia pack').trim().slice(0, 140),
      questions: quiz.questions,
      createdAt: quiz.createdAt || new Date().toISOString(),
    };
    const existingIdx = list.findIndex((q) => q.id === record.id);
    if (existingIdx >= 0) {
      list[existingIdx] = record;
    } else {
      list.unshift(record);
    }
    safeWrite(customKey(), list);
    const newlyUnlocked = unlockCreatorAchievement();
    return { record, newlyUnlocked };
  }

  function deleteCustomQuiz(id) {
    const list = getCustomQuizzes().filter((q) => q.id !== id);
    safeWrite(customKey(), list);
  }

  return {
    ACHIEVEMENTS,
    setActiveAccount,
    getPrefs,
    savePrefs,
    getStats,
    recordRunStats,
    getHighScores,
    addHighScore,
    getBestScoreForCategory,
    isNewPersonalBest,
    clearHighScores,
    resetAllData,
    getCustomQuizzes,
    saveCustomQuiz,
    deleteCustomQuiz,
  };
})();
