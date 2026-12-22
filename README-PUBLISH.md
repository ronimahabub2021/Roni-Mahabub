# RM. Portfolio — Publish & Domain Guide

Portfolio of **Md. Roni Mahabub — AI Engineer | AI Automation Engineer**.
Current canonical URL: https://ronimahabub2021.github.io/Roni-Mahabub/

## Files to upload (site root)
`index.html`, `404.html`, `config.js`, `main.js`, `style.css`, `preloader.css`,
`preloader.js`, `favicon.js`, `sitemap.xml`, `robots.txt`, `manifest.json`,
`icon.svg`, plus `assets/` (hero, posters) and `videos/` folders.
Do **not** upload secrets or `.env` files — this is a static site, none are needed.

## Option A — GitHub Pages (free, current)
1. Push the files above to the `Roni-Mahabub` repo (branch `main`, root).
2. Repo → Settings → Pages → Source: `main` / root. Wait ~1 minute, open the URL.
3. GitHub Pages serves `404.html` automatically for unknown paths.

## Option B — Custom domain (recommended later)
1. Buy a domain, e.g. `ronimahabub.com` (check availability; ~$10–15/year).
2. In the repo: Settings → Pages → Custom domain → enter the domain → Save.
   This creates a `CNAME` file in the repo — keep it.
3. At your registrar's DNS panel add:
   - Apex (`ronimahabub.com`): four `A` records →
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: one `CNAME` record → `ronimahabub2021.github.io`
4. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in Pages settings.
5. **After the domain is live**, update these to the new domain everywhere:
   canonical + `og:url` + JSON-LD URLs in `index.html`, `sitemap.xml`, `robots.txt`.
   Then resubmit the sitemap in Search Console (below).

## Google Search Console (do this once, free)
1. Go to https://search.google.com/search-console → Add property.
   - Custom domain: choose **Domain** property, verify with the TXT record Google gives you.
   - GitHub Pages URL: choose **URL prefix**, verify with the HTML meta tag
     (paste it into `index.html` `<head>`) or the HTML file upload.
2. Sitemaps → enter `sitemap.xml` → Submit.
3. URL Inspection → paste the homepage URL → **Request indexing**.
4. Also add the site to Bing Webmaster Tools (can import from Search Console).

## Honest SEO expectations
- Technical SEO here is complete: title/meta, canonical, OG/Twitter, JSON-LD
  (Person + WebSite + ProfilePage + project ItemList), sitemap, robots, semantic
  headings, alt text, fast WebP/lazy media.
- Ranking #1 is **not** guaranteed by any of this. For your own name
  ("Md. Roni Mahabub") you should rank at/near the top within weeks once indexed,
  helped by GitHub + LinkedIn linking to the site.
- Competitive terms ("AI Engineer Bangladesh") take months: publish content
  (project write-ups, blog posts), earn backlinks (LinkedIn posts, GitHub READMEs,
  community profiles), and keep the site updated. A custom domain helps branding
  and trust more than raw ranking.
- Check progress monthly in Search Console → Performance (queries, impressions, clicks).

## Quick wins after publish
- Add the portfolio URL to LinkedIn (Contact info + Featured), GitHub profile README,
  and CVs — consistent name/title everywhere.
- Share each project demo on LinkedIn with a link back to the portfolio.
- Keep demo/sample data labelled; never add fake stats, clients, or testimonials.

## Selling setup (optional, khali thakle site ekhon-i kaj kore)
- **Calendly / booking link:** `config.js` → `contact.bookUrl` e link bosale "Book a short intro call" + project conversation button shekhane jabe. Khali thakle WhatsApp/email diye booking hobe.
- **Google Analytics:** `config.js` → `analytics.gaMeasurementId` e `G-XXXX` bosalei load hobe (CTA click event soho). Khali = kono tracking nai.
- **Plausible:** `analytics.plausibleDomain` e domain bosale load hobe. Khali = off.
- **Lead form:** backend lage na — form WhatsApp / Gmail / mail app e brief sajiye khule dey; visitor nije send chaple tobei jay.
- **Pricing:** site-e dam lekha nai (contact-for-pricing). Dam bosate chaile `config.js` services card-er `pricing` line bodlao.
