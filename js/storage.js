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

  function getPrefs() {
    return { ...DEFAULT_PREFS, ...safeRead(KEYS.PREFS, {}) };
  }

  function savePrefs(partial) {
    const next = { ...getPrefs(), ...partial };
    safeWrite(KEYS.PREFS, next);
    return next;
  }

  function getStats() {
    const stored = safeRead(KEYS.STATS, {});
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
    safeWrite(KEYS.STATS, stats);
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
    safeWrite(KEYS.STATS, { ...DEFAULT_STATS });
    safeWrite(KEYS.CUSTOM, []);
  }

  // ======================== CUSTOM QUIZZES ========================
  function getCustomQuizzes() {
    const list = safeRead(KEYS.CUSTOM, []);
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
    safeWrite(KEYS.CUSTOM, list);
    const newlyUnlocked = unlockCreatorAchievement();
    return { record, newlyUnlocked };
  }

  function deleteCustomQuiz(id) {
    const list = getCustomQuizzes().filter((q) => q.id !== id);
    safeWrite(KEYS.CUSTOM, list);
  }

  let cloudScoresCache = [];

  function exportLocalProfile() {
    return {
      stats: getStats(),
      customQuizzes: getCustomQuizzes(),
    };
  }

  function mergeCloudProfile(cloudData) {
    if (!cloudData || typeof cloudData !== 'object') {
      return exportLocalProfile();
    }

    const localStats = getStats();
    const cs = cloudData.stats && typeof cloudData.stats === 'object' ? cloudData.stats : {};

    const mergedCatStats = { ...localStats.categoryStats };
    if (cs.categoryStats && typeof cs.categoryStats === 'object') {
      for (const [catId, remoteEntry] of Object.entries(cs.categoryStats)) {
        if (!remoteEntry || typeof remoteEntry !== 'object') continue;
        const localEntry = mergedCatStats[catId];
        const remoteAns = Number(remoteEntry.answered) || 0;
        const remoteCor = Number(remoteEntry.correct) || 0;
        if (!localEntry || remoteAns > (Number(localEntry.answered) || 0)) {
          mergedCatStats[catId] = { answered: remoteAns, correct: remoteCor };
        }
      }
    }

    const mergedStats = {
      gamesPlayed: Math.max(localStats.gamesPlayed, Number(cs.gamesPlayed) || 0),
      totalAnswered: Math.max(localStats.totalAnswered, Number(cs.totalAnswered) || 0),
      totalCorrect: Math.max(localStats.totalCorrect, Number(cs.totalCorrect) || 0),
      bestSurvivalStreak: Math.max(localStats.bestSurvivalStreak, Number(cs.bestSurvivalStreak) || 0),
      highestScore: Math.max(localStats.highestScore, Number(cs.highestScore) || 0),
      dailyCompletedDates: Array.from(new Set([
        ...localStats.dailyCompletedDates,
        ...(Array.isArray(cs.dailyCompletedDates) ? cs.dailyCompletedDates : []),
      ])),
      categoriesPlayed: Array.from(new Set([
        ...localStats.categoriesPlayed,
        ...(Array.isArray(cs.categoriesPlayed) ? cs.categoriesPlayed : []),
      ])),
      categoryStats: mergedCatStats,
      achievements: Array.from(new Set([
        ...localStats.achievements,
        ...(Array.isArray(cs.achievements) ? cs.achievements : []),
      ])),
    };

    saveStats(mergedStats);

    const localPacks = getCustomQuizzes();
    const remotePacks = Array.isArray(cloudData.customQuizzes) ? cloudData.customQuizzes : [];
    const byId = new Map();
    for (const p of [...localPacks, ...remotePacks]) {
      if (p && p.id && !byId.has(p.id)) {
        byId.set(p.id, p);
      }
    }
    const mergedPacks = Array.from(byId.values()).slice(0, 50);
    safeWrite(KEYS.CUSTOM, mergedPacks);

    return { stats: mergedStats, customQuizzes: mergedPacks };
  }

  function setCloudScores(scores) {
    cloudScoresCache = Array.isArray(scores) ? scores : [];
  }

  function getCombinedHighScores() {
    const combined = [...cloudScoresCache, ...getHighScores()];
    const seenIds = new Set();
    const seenSigs = new Set();
    const deduped = [];

    for (const item of combined) {
      if (!item) continue;
      if (item.id && seenIds.has(item.id)) continue;
      const sig = `${item.name || ''}|${Number(item.score) || 0}|${item.date || ''}`;
      if (seenSigs.has(sig)) continue;
      if (item.id) seenIds.add(item.id);
      seenSigs.add(sig);
      deduped.push(item);
    }

    deduped.sort((a, b) => {
      const scoreDiff = (Number(b.score) || 0) - (Number(a.score) || 0);
      if (scoreDiff !== 0) return scoreDiff;
      const correctDiff = (Number(b.correct) || 0) - (Number(a.correct) || 0);
      if (correctDiff !== 0) return correctDiff;
      return new Date(b.date || 0) - new Date(a.date || 0);
    });

    return deduped;
  }

  return {
    ACHIEVEMENTS,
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
    exportLocalProfile,
    mergeCloudProfile,
    setCloudScores,
    getCombinedHighScores,
  };
})();
