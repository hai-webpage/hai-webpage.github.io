# HAI webpage

Jekyll site for the HAI event, built with the `github-pages` gem.

## Local development

Requires Ruby 3.4 (see `.ruby-version`). Ruby 4.x does not work: `github-pages` 232
depends on `commonmarker < 1.0`, which supports Ruby < 4.0 only.

```
gem install bundler:2.7.2
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

Content lives in `_data/*.yml` (speakers, sessions, schedule, partners, organizers)
and is rendered by the templates in `_includes/`.

## Site structure

| Path | Purpose |
|------|---------|
| `_config.yml` | Event-level text, dates, hero/about/highlight blocks, pitch and poster content, sponsorship |
| `_data/speakers.yml`, `sessions.yml`, `schedule.yml` | Programme content |
| `_data/partners.yml`, `organizers.yml` | Logos shown on the home page |
| `index.html`, `programme.html`, `speakers.html`, `sponsor.html`, `pitch.html`, `poster.html` | Pages; each stacks `_includes/` sections |
| `img/` | Images (people, logos, section backgrounds) |
| `assets/` | Large media (the highlights video) |
| `CNAME` | Custom domain for GitHub Pages |

## Rolling over to a new year

Work through this when starting a new edition from a copy of the previous one.

### 1. Identity and URLs
- [ ] `_config.yml`: `title`, `description`, `eventVenue`, `eventDate`, `heroTitle` (edition number and year).
- [ ] `_config.yml`: `url` must match the domain served via `CNAME`. It feeds the sitemap, canonical tags and Open Graph tags. Keep `baseurl: ""`.
- [ ] `CNAME`: set the domain for this edition.
- [ ] `_config.yml`: `email` and `organizer*` fields, if they changed.

### 2. Images and media
- [ ] Replace the hero image (`heroImage`, in `img/sections-background/`) and update `socialImage` / `socialImageSrcGooglePlus`, which should point to the same file or a 1200x630 share image.
- [ ] Update `gohPhoto`, `gohName`, `gohTitle`, `gohDesignation` (or remove `goh.html` from `index.html`).
- [ ] Replace the highlights video in `assets/` and update `highlightsVideo`, `highlightsTitle`, `highlightsDescription`. The include is `_includes/2025highlights.html`; rename it (and its reference in `index.html`) to the current year or something generic.
- [ ] Refresh `statisticTitle` and `statisticBlock` numbers.
- [ ] Keep new images small (headshots about 600 px wide, backgrounds about 2000 px). The image folder was reduced from 76 MB to 30 MB in the 2026 cleanup, so avoid re-adding multi-megabyte originals.

### 3. Programme data
- [ ] `_data/speakers.yml`: replace speakers and thumbnails (`img/people/`).
- [ ] `_data/sessions.yml` and `_data/schedule.yml`: new dates, venues, sessions.
- [ ] `_data/partners.yml` and `_data/organizers.yml`: update logos in `img/partners/` and `img/organizers/`.
- [ ] `_config.yml`: sponsorship blocks (`sponsorDescription`, `sponsorRows`, sponsor details).

### 4. Pitch and poster
- [ ] Update dates, prizes, topics and FAQ in the `pitch*` and `poster*` blocks of `_config.yml`.
- [ ] If a call is closed, keep the `closed-notice.html` include on that page. Remove it when a call opens.
- [ ] Re-add apply buttons only when the call is open.

### 5. Search and sharing
- [ ] Check `<title>`, `og:*` tags and the canonical URL on a built page (`bundle exec jekyll build`, then look at `_site/index.html`).
- [ ] The 2026 site has no structured data. Add valid `schema.org` Event JSON-LD (dates, venue address, organizer) to `_layouts/default.html` if wanted, and validate it with Google's Rich Results Test.
- [ ] After deploying, refresh link previews with the LinkedIn Post Inspector and Facebook Sharing Debugger.

### 6. Archiving the previous edition
- [ ] In the old repo set `archived: true`, `archiveUrl` (the current site) in `_config.yml`. This shows the archive banner on every page.
- [ ] Move the old site to its own address, such as a year subdomain. Set `url` and `CNAME` in the old repo to that address so its canonical tags stay correct.
- [ ] Update the "past editions" link on the new site.

### 7. Before publishing
- [ ] Run `bundle exec jekyll serve` and click through every page: preloader, counters, schedule tabs, speaker and session modals, and the pitch and poster pages.
- [ ] Check the browser console for errors and 404s.
- [ ] Search the repo for the old year (`grep -rn "2026"` and `grep -rn "HAI26"`) to catch leftovers.
