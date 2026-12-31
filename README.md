# KNOW-NEW-NOW
An educational and knowledge-sharing platform built as a clean, fast, beginner-friendly web app — designed to be student- and elder-friendly.

## Project Structure
- [index.html](index.html) — Home page with in-site search, Daily Dose cards, Interactive Daily Quiz, and Ask AI Topic Summarizer
- [articles.html](articles.html) — Filterable articles gallery
- [playlists.html](playlists.html) — Filterable curated learning playlists
- [css/styles.css](css/styles.css) — Shared dark-theme design system and responsive layout
- [js/data.js](js/data.js) — Centralized content (facts, riddles, quizzes, articles, playlists)
- [js/app.js](js/app.js) — Interactive logic (quiz scoring, search, Ask AI summarizer, newsletter modal)
- `images/` — Brand logo and topic thumbnails

---

## Roadmap: From Static Prototype to Full Platform

### Phase 1: Solid Foundation & UI/UX (Completed)
- Unified dark-mode design system with accessible contrast and mobile-first responsive grids
- Shared header with brand logo (`images/KNOW NEW NOW.png`), sticky navigation bar, and footer across all pages
- Fixed broken image paths on `articles.html` and `playlists.html`

### Phase 2: Interactive Frontend Features (Completed)
- **Daily Dose**: Shufflable facts, trivia, and riddles with toggleable answer reveals
- **Interactive Daily Quiz**: Multi-question quiz with category badges, explanations, and persistent score tracking via `localStorage`
- **In-Site Search**: Instant search across articles, playlists, and quiz topics (with Google search fallback)
- **Ask AI Topic Summarizer**: Live topic summaries powered by the Wikipedia REST API with built-in offline fallback notes
- **Newsletter Modal**: Clean signup modal replacing browser `prompt()`/`alert()` popups

### Phase 3: Real Backend & Automation (Next Steps)
1. **Real Newsletter Delivery**: Connect the newsletter form to a free form endpoint (e.g., Formspree, Web3Forms, or Buttondown) so subscribers actually receive emails.
2. **True LLM Chatbot**: Add a lightweight serverless function (Vercel / Cloudflare Worker / Netlify Function) to call the Gemini API securely without exposing your API key in frontend JS.
3. **Dynamic Content Management**: Move `js/data.js` into a JSON/Markdown CMS or Google Sheets / Supabase backend so you can publish new quizzes and articles without editing code.

### Phase 4: Community & Personalization
- User accounts (Supabase / Firebase Auth) to save quiz streaks and favorite playlists across devices
- Leaderboards and daily "Did You Know?" push/email digests

---

> *"A nuisance of the NEW SENSE — Know New Now"*  
> ~ **Donthi Nishitha**
