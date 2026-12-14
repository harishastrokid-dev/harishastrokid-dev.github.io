import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, '../data/daily-web-facts.json');

function getUtcDateParts() {
  const now = new Date();
  const year = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return {
    dateKey: `${year}-${mm}-${dd}`,
    mm,
    dd,
    monthDayLabel: `${monthNames[now.getUTCMonth()]} ${now.getUTCDate()}`,
    currentYear: year,
  };
}

function mapOpenTdbCategory(rawCategory = '') {
  const cat = rawCategory.toLowerCase();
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
    return str;
  }
}

function shuffleWithIndex(correctAnswer, incorrectAnswers) {
  const all = [
    { text: correctAnswer, isCorrect: true },
    ...incorrectAnswers.map((text) => ({ text, isCorrect: false })),
  ];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return {
    options: all.map((o) => o.text),
    correctIndex: all.findIndex((o) => o.isCorrect),
  };
}

async function fetchOpenTdb(dateKey) {
  const url = 'https://opentdb.com/api.php?amount=24&type=multiple&encode=url3986';
  const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`OpenTDB HTTP ${res.status}`);
  const data = await res.json();
  if (!data || data.response_code !== 0 || !Array.isArray(data.results)) {
    throw new Error('OpenTDB returned invalid payload');
  }

  const questions = [];
  data.results.forEach((item, idx) => {
    const question = safeDecode(item.question || '').trim();
    const correct = safeDecode(item.correct_answer || '').trim();
    const incorrect = Array.isArray(item.incorrect_answers)
      ? item.incorrect_answers.map((s) => safeDecode(s).trim()).filter(Boolean)
      : [];
    const uniqueOpts = new Set([correct, ...incorrect]);
    if (!question || !correct || incorrect.length !== 3 || uniqueOpts.size !== 4) return;

    const { options, correctIndex } = shuffleWithIndex(correct, incorrect);
    const difficulty = ['easy', 'medium', 'hard'].includes(item.difficulty) ? item.difficulty : 'medium';
    const rawCat = safeDecode(item.category || '');

    questions.push({
      id: `web-otdb-${dateKey}-${idx}`,
      category: mapOpenTdbCategory(rawCat),
      difficulty,
      question,
      options,
      correctIndex,
      explanation: `Correct answer: ${correct} (Topic: ${rawCat || 'General Trivia'}).`,
      isWebFact: true,
      source: 'Open Trivia DB',
      fetchedDate: dateKey,
    });
  });

  return questions;
}

function buildWikiYearQuestions(events, monthDayLabel, dateKey, currentYear) {
  const questions = [];
  for (let i = 0; i < events.length && questions.length < 4; i++) {
    const ev = events[i];
    const year = Number(ev.year);
    const text = typeof ev.text === 'string' ? ev.text.trim() : '';
    if (!Number.isInteger(year) || year < 500 || year > currentYear || !text || text.length < 24) {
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

    const { options, correctIndex } = shuffleWithIndex(
      String(year),
      Array.from(distractors).map((y) => String(y))
    );

    const firstPage = Array.isArray(ev.pages) && ev.pages[0] ? ev.pages[0] : null;
    const rawUrl = firstPage?.content_urls?.desktop?.page || '';
    const sourceUrl = /^https:\/\//i.test(rawUrl) ? rawUrl : '';

    questions.push({
      id: `web-wiki-${dateKey}-${i}`,
      category: 'history',
      difficulty: 'medium',
      question: `On ${monthDayLabel} in which year did this historic event happen: "${text}"?`,
      options,
      correctIndex,
      explanation: `This happened on ${monthDayLabel}, ${year}.`,
      isWebFact: true,
      source: 'Wikipedia On This Day',
      sourceUrl,
      fetchedDate: dateKey,
    });
  }
  return questions;
}

async function fetchWikipediaOnThisDay(mm, dd, monthDayLabel, dateKey, currentYear) {
  const url = `https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${mm}/${dd}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'TriviaPulseBot/1.0 (https://harishastrokid-dev.github.io/triviapulse-quiz/)',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Wikipedia HTTP ${res.status}`);
  const data = await res.json();
  const selected = Array.isArray(data.selected) ? data.selected : [];

  const facts = selected
    .filter((ev) => ev && typeof ev.text === 'string' && ev.year)
    .slice(0, 6)
    .map((ev, idx) => {
      const page = Array.isArray(ev.pages) && ev.pages[0] ? ev.pages[0] : null;
      const pageUrl = page?.content_urls?.desktop?.page || '';
      return {
        id: `fact-${dateKey}-${idx}`,
        year: Number(ev.year),
        title: page?.titles?.normalized || `On ${monthDayLabel}, ${ev.year}`,
        summary: ev.text.trim(),
        url: /^https:\/\//i.test(pageUrl) ? pageUrl : 'https://en.wikipedia.org/wiki/Wikipedia:Selected_anniversaries',
        date: dateKey,
      };
    });

  const questions = buildWikiYearQuestions(selected, monthDayLabel, dateKey, currentYear);
  return { facts, questions };
}

async function main() {
  const { dateKey, mm, dd, monthDayLabel, currentYear } = getUtcDateParts();

  const [otdbResult, wikiResult] = await Promise.allSettled([
    fetchOpenTdb(dateKey),
    fetchWikipediaOnThisDay(mm, dd, monthDayLabel, dateKey, currentYear),
  ]);

  const sources = [];
  let facts = [];
  let questions = [];

  if (wikiResult.status === 'fulfilled') {
    facts = wikiResult.value.facts;
    questions.push(...wikiResult.value.questions);
    sources.push('Wikipedia On This Day');
  } else {
    console.warn('Wikipedia fetch warning:', wikiResult.reason?.message || wikiResult.reason);
  }

  if (otdbResult.status === 'fulfilled') {
    questions.push(...otdbResult.value);
    sources.push('Open Trivia DB');
  } else {
    console.warn('OpenTDB fetch warning:', otdbResult.reason?.message || otdbResult.reason);
  }

  if (facts.length === 0 && questions.length === 0) {
    console.error('No facts or questions could be fetched; keeping existing daily-web-facts.json intact.');
    process.exit(0);
  }

  // Deduplicate questions by normalized prompt
  const seen = new Set();
  questions = questions.filter((q) => {
    const norm = q.question.toLowerCase().trim();
    if (seen.has(norm)) return false;
    seen.add(norm);
    return true;
  });

  const output = {
    date: dateKey,
    updatedAt: new Date().toISOString(),
    sources,
    facts,
    questions,
  };

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(output, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${facts.length} facts and ${questions.length} web questions for ${dateKey}.`);
}

main().catch((err) => {
  console.error('Unexpected error in fetch-daily-facts:', err);
  process.exit(1);
});
