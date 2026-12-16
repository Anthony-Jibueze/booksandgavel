# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Books & Gavel is a static bookstore website exported from a Claude artifact
(https://claude.ai/artifact/37CgSu1TtDLCth5AsEeBrX). There is no build step, no package manager,
and no dependencies to install. The entire application — HTML, CSS, JavaScript, book data, and
companion text — lives in a single `index.html` (≈7 MB).

## Development

**Preview the site locally:**
```bash
npx serve .
# or
python3 -m http.server 8000
```

No build, compile, lint, or test commands exist. Changes to `index.html` are immediately reflected
on reload.

## Architecture

Everything is in `index.html`. Navigation is hash-based (`#book-nclp`, `#blog`, etc.), so the
browser never makes a new page request. JavaScript inside the file intercepts hash changes and
shows/hides sections.

**Client-side persistence:** All user state (demo sign-in, My Library, reading progress, test
scores, reviews) is stored in `localStorage`. Nothing is sent to a server in this static build.

**Assets:**
- `covers/` — 26 book cover images referenced by `<img>` tags inside `index.html`
- `art/` — 6 images for the home page service cards

**Key configuration** (search for the `Social media` comment in `index.html`):
- `DOMAIN` — set to `booksandgavel.com`; controls share button URLs and book links
- `PREVIEW_URL` — fallback URL used when the site is not on `booksandgavel.com`

**Features that only work on claude.ai** (not on static hosting): real sign-in, shared database
(reviews, libraries, author portal), contact form / newsletter delivery, and statement downloads
via Claude's save dialog. The page degrades gracefully for all of these.

## Updating the site

The Claude artifact remains the working copy. To update:
1. Edit the artifact on claude.ai.
2. Export again and replace `index.html`, plus any new/changed files in `covers/` and `art/`.

## Deployment workflow (Vercel + GitHub connected)

The repo is linked to Vercel. The rule: **only `main` is live.**

**Everyday flow:**
1. Create a feature branch — never commit directly to `main`
2. Preview locally: `npx serve .` → http://localhost:3000
3. Push the branch → Vercel auto-builds a preview URL (shown in Vercel dashboard and on the GitHub PR)
4. Verify on the preview URL, then merge into `main`
5. Vercel deploys to booksandgavel.com automatically (~1 min after merge)

**If something breaks after going live:** Vercel dashboard → Deployments → find the last good
deploy → Instant Rollback / Promote to Production.

## Adding authentication

Build auth on a branch and test locally first. Before sign-in redirects will work, add both
`http://localhost:3000` and the Vercel preview URL to **Supabase → Authentication → URL
Configuration** as allowed redirect URLs. Use a separate Supabase project for test data so test
accounts never mix with real customers. Merge to `main` only once the preview link is confirmed
working.
