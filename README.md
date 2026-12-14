# TriviaPulse — Full Interactive Quiz Website

A complete, multi-page interactive trivia website built with vanilla HTML, CSS, and JavaScript—zero build step, zero external dependencies, works offline directly from `index.html`.

## Pages & Features

- **Home (`#home`):** Full landing page featuring a Hero CTA for **Until You Lose**, live personal stats strip, a **Daily Challenge** spotlight card, featured trivia worlds, and quick-launch modes.
- **Play Arena (`#play`):**
  - **Until You Lose (Default):** Endless survival mode where every newest question keeps coming until a wrong answer or timeout ends your streak (automatically reshuffling if you clear the entire deck).
  - **Classic Mode:** Fixed rounds of 5, 10, or 15 questions.
  - **Daily Challenge:** A deterministic 10-question daily quiz seeded by today's calendar date.
  - **20-Second Circular Timer, Speed & Streak Multipliers, Post-Run Answer Review.**
- **Categories Explorer (`#categories`):** Browse and search all **6 trivia worlds** (**90 curated questions**: Science & Nature, Technology, World History, Geography, Pop Culture & Arts, Sports & Games) plus your own custom packs.
- **Create Quiz Studio (`#create`):** Build, edit, save, play, and export/import custom trivia packs as `.json` files.
- **Leaderboard & Analytics (`#leaderboard`):** Hall of Fame Top 3 podium, filterable full leaderboard, lifetime profile stats, per-category accuracy mastery bars, and **8 unlockable achievement badges**.
- **Daily Web Fact Search (Live + Automated):** Searches Open Trivia Database and Wikipedia "On This Day" daily for fresh facts and quiz questions, plus an automated GitHub Actions workflow (`.github/workflows/daily-facts.yml`) that refreshes `data/daily-web-facts.json` and redeploys GitHub Pages every day at 06:00 UTC.
- **Google Sign-In (Google Identity Services):** Optional direct Google OAuth 2.0 sign-in with per-account local stats, badges, and custom quiz packs (zero backend or Firebase needed; falls back cleanly to Guest mode).
- **Settings, Rules & FAQ (`#about` / `#settings`):** Light/Dark mode switch, sound, timer, and daily web search toggles, scoring formula breakdown, keyboard shortcuts (`1`–`4`, `A`–`D`, `Enter`/`Space`), FAQ accordion, and local data reset.

## Google Sign-In Setup

TriviaPulse works immediately in Guest mode with zero configuration. To enable **Sign In with Google** directly on GitHub Pages:

1. Open [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) and create an **OAuth client ID** (**Web application**).
2. Under **Authorized JavaScript origins**, add `https://harishastrokid-dev.github.io` (and `http://localhost` for local testing).
3. Paste your Client ID (`...apps.googleusercontent.com`) into `js/google-config.js` (or paste it inside the Sign In modal's quick-test box).

## How to Run

Open `index.html` directly in any modern browser, or deploy the folder directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
