/**
 * Client-Side Daily Web Fact & Trivia Search Module
 * Fetches live trivia from Open Trivia DB and historical facts from Wikipedia "On This Day",
 * with fallback to the daily GitHub Actions bundle (data/daily-web-facts.json).
 */
window.QuizWebFacts = (() => {
  const CACHE_KEY = 'triviapulse_web_facts_cache_v1';
  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  let memoryData = null;

  function getTodayParts() {
    const now = new Date();
    const y = now.getFullYear();
    const mNum = now.getMonth() + 1;
    const dNum = now.getDate();
    return {
      todayKey: `${y}-${String(mNum).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`,
      mm: String(mNum).padStart(2, '0'),
      dd: String(dNum).padStart(2, '0'),
      monthDayLabel: `${MONTH_NAMES[now.getMonth()]} ${dNum}`,
      currentYear: y,
    };
  }

  function safeReadCache() {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  function safeWriteCache(data) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota / privacy mode errors
    }
  }

  function mapOpenTdbCategory(rawCategory = '') {
    const cat = String(rawCategory).toLowerCase();
    if (cat.includes('science: computers') || cat.includes('gadgets')) return 'tech';
    if (cat.includes('science') || cat.includes('nature') || cat.includes('animals')) return 'science';
    if (cat.includes('history') || cat.includes('politics')) return 'history';
    if (cat.includes('geography')) return 'geography';
    if (cat.includes('sports')) return 'sports';
    return 'culture';
  }

  function safeDecode(str) {
    try {
      return decodeURIComponent(str);
    } catch {
      return String(str || '');
    }
  }

  function shuffleOptions(correct, incorrect) {
    const arr = [
      { text: correct, isCorrect: true },
      ...incorrect.map((text) => ({ text, isCorrect: false })),
    ];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return {
      options: arr.map((o) => o.text),
      correctIndex: arr.findIndex((o) => o.isCorrect),
    };
  }

  function buildWikiYearQuestions(events, monthDayLabel, todayKey) {
    if (!Array.isArray(events)) return [];
    const currentYear = new Date().getFullYear();
    const out = [];

    for (let i = 0; i < events.length && out.length < 4; i++) {
      const ev = events[i];
      const year = Number(ev && ev.year);
      const text = ev && typeof ev.text === 'string' ? ev.text.trim() : '';
      if (!Number.isInteger(year) || year < 500 || year > currentYear || text.length < 24) {
        continue;
      }

      const distractors = new Set();
      const offsets = [-35, -18, -9, 9, 17, 32, -55, 48];
      for (const offset of offsets) {
        const candidate = year + offset;
        if (candidate > 0 && candidate <= currentYear && candidate !== year) {
          distractors.add(candidate);
        }
        if (distractors.size === 3) break;
      }
      if (distractors.size < 3) continue;

      const { options, correctIndex } = shuffleOptions(
        String(year),
        Array.from(distractors).map((y) => String(y))
      );

      const firstPage = Array.isArray(ev.pages) && ev.pages[0] ? ev.pages[0] : null;
      const rawUrl = firstPage && firstPage.content_urls && firstPage.content_urls.desktop
        ? firstPage.content_urls.desktop.page
        : '';
      const sourceUrl = /^https:\/\//i.test(rawUrl) ? rawUrl : '';

      out.push({
        id: `web-wiki-${todayKey}-${i}`,
        category: 'history',
        difficulty: 'medium',
        question: `On ${monthDayLabel} in which year did this historic event happen: "${text}"?`,
        options,
        correctIndex,
        explanation: `This happened on ${monthDayLabel}, ${year}.`,
        isWebFact: true,
        source: 'Wikipedia On This Day',
        sourceUrl,
        fetchedDate: todayKey,
      });
    }

    return out;
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function fetchLiveOpenTdb(todayKey) {
    const res = await fetchWithTimeout(
      'https://opentdb.com/api.php?amount=20&type=multiple&encode=url3986'
    );
    if (!res.ok) throw new Error(`OpenTDB HTTP ${res.status}`);
    const data = await res.json();
    if (!data || data.response_code !== 0 || !Array.isArray(data.results)) {
      throw new Error('OpenTDB invalid payload');
    }

    const questions = [];
    data.results.forEach((item, idx) => {
      const question = safeDecode(item.question || '').trim();
      const correct = safeDecode(item.correct_answer || '').trim();
      const incorrect = Array.isArray(item.incorrect_answers)
        ? item.incorrect_answers.map((s) => safeDecode(s).trim()).filter(Boolean)
        : [];
      const unique = new Set([correct, ...incorrect]);
      if (!question || !correct || incorrect.length !== 3 || unique.size !== 4) return;

      const { options, correctIndex } = shuffleOptions(correct, incorrect);
      const difficulty = ['easy', 'medium', 'hard'].includes(item.difficulty) ? item.difficulty : 'medium';
      const rawCat = safeDecode(item.category || '');

      questions.push({
        id: `web-otdb-${todayKey}-${idx}`,
        category: mapOpenTdbCategory(rawCat),
        difficulty,
        question,
        options,
        correctIndex,
        explanation: `Correct answer: ${correct} (Topic: ${rawCat || 'General Trivia'}).`,
        isWebFact: true,
        source: 'Open Trivia DB',
        fetchedDate: todayKey,
      });
    });

    return questions;
  }

  async function fetchLiveWikipedia(mm, dd, monthDayLabel, todayKey) {
    const res = await fetchWithTimeout(
      `https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${mm}/${dd}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) throw new Error(`Wikipedia HTTP ${res.status}`);
    const data = await res.json();
    const selected = Array.isArray(data.selected) ? data.selected : [];

    const facts = selected
      .filter((ev) => ev && typeof ev.text === 'string' && ev.year)
      .slice(0, 6)
      .map((ev, idx) => {
        const page = Array.isArray(ev.pages) && ev.pages[0] ? ev.pages[0] : null;
        const rawUrl = page && page.content_urls && page.content_urls.desktop
          ? page.content_urls.desktop.page
          : '';
        return {
          id: `fact-${todayKey}-${idx}`,
          year: Number(ev.year),
          title: (page && page.titles && page.titles.normalized) || `On ${monthDayLabel}, ${ev.year}`,
          summary: ev.text.trim(),
          url: /^https:\/\//i.test(rawUrl) ? rawUrl : 'https://en.wikipedia.org/wiki/Wikipedia:Selected_anniversaries',
          date: todayKey,
        };
      });

    const questions = buildWikiYearQuestions(selected, monthDayLabel, todayKey);
    return { facts, questions };
  }

  async function fetchStaticBundle() {
    if (window.location && window.location.protocol === 'file:') {
      return null;
    }
    const res = await fetchWithTimeout('data/daily-web-facts.json', {}, 5000);
    if (!res.ok) return null;
    const json = await res.json();
    return json && typeof json === 'object' ? json : null;
  }

  function deduplicateQuestions(list) {
    const seen = new Set();
    return list.filter((q) => {
      if (!q || typeof q.question !== 'string') return false;
      const norm = q.question.toLowerCase().trim();
      if (!norm || seen.has(norm)) return false;
      seen.add(norm);
      return true;
    });
  }

  function getCachedData() {
    if (memoryData) return memoryData;
    const { todayKey } = getTodayParts();
    const cached = safeReadCache();
    if (cached && cached.date === todayKey) {
      memoryData = cached;
      return cached;
    }
    return null;
  }

  async function loadDailyWebFacts({ forceRefresh = false } = {}) {
    const { todayKey, mm, dd, monthDayLabel } = getTodayParts();

    if (!forceRefresh) {
      const cached = safeReadCache();
      if (
        cached
        && cached.date === todayKey
        && ((Array.isArray(cached.questions) && cached.questions.length > 0)
          || (Array.isArray(cached.facts) && cached.facts.length > 0))
      ) {
        memoryData = cached;
        if (window.QuizData && typeof window.QuizData.setWebQuestions === 'function') {
          window.QuizData.setWebQuestions(cached.questions || []);
        }
        return cached;
      }
    }

    const [otdbRes, wikiRes, bundleRes] = await Promise.allSettled([
      fetchLiveOpenTdb(todayKey),
      fetchLiveWikipedia(mm, dd, monthDayLabel, todayKey),
      fetchStaticBundle(),
    ]);

    let facts = [];
    let questions = [];
    const origins = [];

    if (wikiRes.status === 'fulfilled') {
      if (wikiRes.value.facts.length > 0) {
        facts = wikiRes.value.facts;
        origins.push('Wikipedia');
      }
      if (wikiRes.value.questions.length > 0) {
        questions.push(...wikiRes.value.questions);
      }
    }

    if (otdbRes.status === 'fulfilled' && otdbRes.value.length > 0) {
      questions.push(...otdbRes.value);
      origins.push('Open Trivia DB');
    }

    // Fall back to pre-fetched daily JSON bundle if live requests produced nothing
    const bundle = bundleRes.status === 'fulfilled' ? bundleRes.value : null;
    if (facts.length === 0 && bundle && Array.isArray(bundle.facts)) {
      facts = bundle.facts;
    }
    if (questions.length === 0 && bundle && Array.isArray(bundle.questions)) {
      questions = bundle.questions;
      origins.push('Daily Bundle');
    }

    questions = deduplicateQuestions(questions);

    const result = {
      date: todayKey,
      updatedAt: new Date().toISOString(),
      origin: origins.length > 0 ? origins.join(' + ') : 'Offline Cache',
      facts,
      questions,
    };

    if (facts.length > 0 || questions.length > 0) {
      memoryData = result;
      safeWriteCache(result);
    }

    if (window.QuizData && typeof window.QuizData.setWebQuestions === 'function') {
      window.QuizData.setWebQuestions(questions);
    }

    return result;
  }

  return {
    mapOpenTdbCategory,
    buildWikiYearQuestions,
    getCachedData,
    loadDailyWebFacts,
  };
})();
