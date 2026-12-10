# Books & Gavel website: static export

Exported on 8 December 2026 from the Claude artifact
https://claude.ai/artifact/37CgSu1TtDLCth5AsEeBrX. It includes the ISBNs and the accessibility
improvements: the skip link, spoken page changes and messages, and the Listen button.

## What is in this folder

| Path | What it is |
|---|---|
| `index.html` | The whole site in one page. The styles, scripts, book data and the companion text are all inside it. |
| `covers/` | The 26 book covers the site uses. |
| `art/` | The 6 pictures on the home page service cards. |

There is no build step. Upload the folder as it is.

## How to deploy

1. Upload everything in this folder to the web root of your host, for example `public_html/` on cPanel.
   Keep `index.html` at the top level, with `covers/` and `art/` beside it.
2. Open your domain. The site loads from `index.html`.

Navigation uses `#` links, such as `#book-nclp`, so the host needs no rewrite rules or server settings.
Any static host works: cPanel shared hosting, Netlify, Cloudflare Pages, GitHub Pages, Vercel or an S3 bucket.

On **booksandgavel.com** (or any subdomain of it) the share buttons and book links use
`https://booksandgavel.com/`. On any other address they still point to the Claude artifact link.
To change this, edit `DOMAIN` and `PREVIEW_URL` near the "Social media" comment in `index.html`.

The fonts load from Google Fonts, so visitors need an internet connection.

## What changes outside Claude

On claude.ai the artifact gets three services from Claude: signed-in identity, a shared database
and file saving. A plain web host has none of these, and the page already handles that:

| Feature | On claude.ai | On your own host |
|---|---|---|
| Catalogue, book pages, blog, gallery, news, PVN checker, companion reading, chapter tests | Works | Works the same |
| Listen (read aloud) button | Works | Works the same: it uses the browser's built-in voice |
| Sign in / Register | Real claude.ai account | A demo sign-in stored only in the visitor's browser |
| My Library, reading progress, test scores | Saved to the shared database | Saved only in the visitor's browser (localStorage) |
| Reviews and reader comments | Shared with every visitor | Seen only by the visitor who wrote them |
| Contact form, newsletter sign-up | Arrive in your owner inbox on the site | Not delivered to you |
| Author portal (statements, sales, reviews) | Works for authors you add | Shows no data, because it needs the shared database |
| Statement download (CSV) | Uses Claude's save dialog | The browser downloads the file normally (changed in this export) |
| Shop checkout | Demonstration only | Demonstration only, with no payments |

To make the contact form, reviews, newsletter and author portal work on your own host, they need a
backend: a form service such as Formspree or Netlify Forms for messages and sign-ups, and a hosted
database with sign-in (such as Firebase or Supabase) for reviews, libraries and the author portal.
Payments need a provider such as Paystack or Flutterwave.

## Keeping it up to date

The Claude artifact is still the working copy. After you change it there, export again and
re-upload `index.html`, plus any new or changed files in `covers/` and `art/`.
