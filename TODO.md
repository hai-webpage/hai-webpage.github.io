# HAI 2027 website: to-do

## Make the site work from mainland China (decision needed)

Goal: the site must be reachable and fast from mainland China, and visible to
Chinese search engines.

**Where it stands**
- The pages themselves are already fine: all fonts, CSS, JS and images are
  self-hosted. Nothing loads from Google, YouTube or other blocked CDNs.
- The risk is the hosting. GitHub Pages (`*.github.io`, IPs `185.199.108-111.153`)
  is often slow or intermittently unreachable from mainland China.
- Google Search Console does not affect who can open the site. It only reports on
  Google search. For China the equivalents are below.

**Tasks**
- [ ] **Measure first.** Test `healthsymposium.ai` from mainland vantage points
      (e.g. itdog.cn, boce.aliyun.com, 17ce.com) and note load time and failures.
      Do this before spending effort on a migration.
- [ ] **Search visibility.** Replace Google Search Console with:
      - Baidu Search Resource Platform (ziyuan.baidu.com) for Baidu. Registration
        and site verification may need a Chinese phone number; check requirements.
      - Bing Webmaster Tools (reachable from China; also feeds some other engines).
- [ ] **Analytics.** Do not use Google Analytics (blocked). Options: Baidu Tongji,
      or a self-hosted privacy-friendly tool (Umami or Plausible). Analytics is
      currently disabled in `_config.yml`.
- [ ] **Hosting option, pick one:**
      1. *Keep GitHub Pages* if the measurement shows acceptable speed.
      2. *Mirror in a Hong Kong region* (Alibaba Cloud OSS+CDN or Tencent Cloud
         COS+CDN). No ICP filing required, usually reachable and faster than
         GitHub. Deploy the built `_site/` with a GitHub Action.
      3. *Hosting inside mainland China* needs an ICP filing, which requires a
         Chinese entity or partner. Likely too heavy unless a local partner exists.
- [ ] **DNS.** The domain's DNS is at name.com, which cannot answer differently
      by region. To send China visitors to a mirror, move DNS to a provider with
      geo-routing (Cloudflare, Route 53, DNSPod, Alibaba DNS), or use a separate
      hostname such as `cn.healthsymposium.ai`.
- [ ] **Keep it China-friendly when adding content.** Do not add Google Fonts,
      Google Maps, reCAPTCHA, Google Analytics, or embedded YouTube, Twitter/X or
      Facebook widgets. Host videos on a platform reachable from China (Bilibili,
      Tencent Video, Youku) or self-host short clips.
- [ ] **Check third-party links** reachable from China (registration platform,
      Luma, Glue Up) and consider a WeChat QR code or contact for Chinese attendees.

## Site content for 2027
- [ ] Confirm organisers, co-organisers and supporters (`_data/organizers.yml` only
      lists A*STAR IAIC for now).
- [ ] Sponsor page: review wording, add 2027 sponsors to `_data/partners.yml` when confirmed.
- [x] Programme: draft 2027 programme published from `HAI2027 Program_Update-2.pdf; theme titles updated from it`
      (`_data/schedule.yml` timings, `_data/sessions.yml` titles and descriptions;
      no speakers yet). Still to do:
      - Day 3 (Masterclass) is a single 8:30-17:00 placeholder; replace when confirmed.
        Its venue is "Venue to be announced" until confirmed (update `dateVenue` in
        `_data/schedule.yml`).
      - Theme 7 (SIMFONI) is published with SIMFONI in the title but no subtitle. The PDF
        says "jointly organised with SIMFONI"; add that line once confirmed.
      - Add speakers when confirmed (restore the speaker and modal templates from the
        `v2026-final` tag if wanted).
      - Remove the "draft programme and may change" notice when the programme is final.
- [ ] Speakers, pitch, poster and registration pages: restore from the `v2026-final` tag
      as needed (e.g. `git checkout v2026-final -- speakers.html`), then replace the data.
      **Remove `noindex: true` from the page front matter** when you restore real content,
      or the page stays hidden from search engines (and remove `sitemap: false` so it is
      listed in the sitemap).
- [ ] Replace the hero and share images if new artwork is made.
- [ ] **Waiting on the 2027 masthead** (REMIND RICARDO). Once available, replace
      `HAI26 Website Masthead.png` in `img/sections-background/`, and update the
      references: `socialImage` (og:image / twitter:card, `_config.yml`) and the
      `image:` front matter in `404.html` and the coming-soon pages. Then refresh
      link previews.

## Housekeeping
- [x] Old 2026 paths: `/programme/`, `/speakers/`, `/pitch/`, `/poster/` show "coming soon"
      pages that link to the 2026 archive, and `404.html` is custom. When real 2027
      content is ready, replace the stub page at the same path (do not add redirects:
      these paths are reused each year). Remove `sitemap: false` from a page when
      it gets real content.
- [ ] Refresh link previews (LinkedIn Post Inspector, Facebook Sharing Debugger).
- [ ] Verify `healthsymposium.ai` at the GitHub organisation level (Pages domain
      verification, TXT record) to prevent subdomain takeover.
- [ ] Accessibility, still open (basic pass done: skip link, landmarks, labelled icon links,
      keyboard menu button, focus ring, reduced motion):
      - Contrast: white text on the orange primary button (`#ff5800`) is about 3.2:1,
        below the 4.5:1 AA minimum for normal text. A darker orange (around `#c94400`)
        would pass; this is a brand decision. Also check hero text over photos.
      - Headings jump from `h1` straight to `h3` (and use `h5` for sub-headings).
        Fixing needs CSS changes because styles are tied to the tag.
      - On mobile, the slide-out menu links stay in the tab order while off-screen.
      - Links with `target="_blank"` do not warn that they open a new tab.
      - Test with a screen reader (VoiceOver) and keyboard only before the site goes live.
- [x] Add valid Event structured data (JSON-LD) for 2027 (`_includes/event-jsonld.html`,
      driven by `eventStartDate`, `eventEndDate`, `eventVenueAddress` in `_config.yml`).
- [x] Venue street address and postal code in `_config.yml` confirmed correct.
- [ ] Run the live homepage through Google's Rich Results Test.
- [ ] Once registration opens, add an `offers` block (URL, price, availability) to the JSON-LD.
