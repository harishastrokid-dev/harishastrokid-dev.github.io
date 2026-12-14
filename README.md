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
- **Firebase Authentication & Cloud Sync:** Optional Email/Password + Google Sign-In with automatic Firestore sync for user stats, achievements, custom quiz packs, and global leaderboard entries (gracefully falls back to Guest mode when unconfigured).
- **Rules & FAQ (`#about`):** Scoring formula breakdown, keyboard shortcuts (`1`–`4`, `A`–`D`, `Enter`/`Space`), FAQ accordion, and local data reset.

## Firebase Setup (Login & Cloud Leaderboard)

TriviaPulse works immediately in Guest mode with zero configuration. To enable **Email/Password & Google Sign-In** and **Cloud Firestore sync**:

1. Create a project in the [Firebase Console](https://console.firebase.google.com/) and register a **Web App**.
2. Go to **Authentication → Sign-in method** and enable **Email/Password** and **Google**.
3. Go to **Authentication → Settings → Authorized domains** and add your GitHub Pages domain (`harishastrokid-dev.github.io`), plus `localhost` for local testing.
4. Copy your `firebaseConfig` object into `js/firebase-config.js` (or paste it directly inside the Sign In modal's quick-test box).
5. *(Optional for cloud sync & global leaderboard)* Create a **Cloud Firestore** database and apply the rules from `firestore.rules` (via the Firebase Console **Firestore → Rules** tab or `firebase deploy --only firestore:rules`).

## How to Run

Open `index.html` directly in any modern browser, or deploy the folder directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
