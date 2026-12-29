# Portfolio Roadmap

## December 2026 refresh

### Phases 4–6 — local release preparation

- [x] Add terminal history, Tab completion, profile commands and résumé access.
- [x] Improve GUI focus, mobile navigation, deep links and reduced motion.
- [x] Add checks in GitHub Actions, canonical metadata, a social preview image and sitemap.
- [ ] Publish and verify GitHub Pages and social previews.

### Phase 3 — visual redesign and project showcase

- [x] Integrate the keyboard-accessible project explorer, direct project links and visible shell navigation. Verify the combined production build at seven viewport sizes from 320px to 1280px.

- [x] Add expandable case studies with the problem, design decision, result and primary documentation for each featured project.
- [x] Capture the public SignalPath dashboard and MineControl sign-in page. Illustrate the IAM analysis workflow and an example S3 finding.
- [x] Respect the reduced-motion preference and pause the background animation when the tab is hidden.

### Phase 2 — shared profile, 2026-12-29

Both views and build-time metadata use src/data/portfolio.js. The four featured projects lead six additional projects. Google and IBM link to credentials. Cisco stays text-only pending a verified badge URL. Project screenshots and detailed case studies remain open.

### Phase 1.5 — collaboration setup, 2026-12-29

- [x] Record file ownership and integration rules in AGENTS.md. Validate portable UI, content and regression skills.
- [x] Run independent read-only checks in three isolated T3 worktrees. All three providers discovered their assigned skills and the repository instructions.
- [x] Check Memorix project identity across the parent and worktrees. Native MCP access varies by provider. Keep shared decisions in Git.

### Phase 1 — local verification, 2026-12-29

- [x] Patch the four flagged packages within the current dependency ranges. Production build passed and npm audit reported zero findings.
- [x] Remove the timed loader, split GUI CSS from the shell and restore section spacing.
- [x] Fix menu wrapping, landscape scrolling, Escape handling and active Contact tracking.
- [x] Place the shell header inside the window, wrap output, scroll new results into view and render typed commands as text. Cancel effects on Escape or a new command.
- [x] Test the production build locally in Edge at 320×568, 375×667, 667×375, 820×1180, 961×768 and 1280×800.

Phase 2 decisions — include internship and full-time opportunities, temporarily omit Edunet, and keep the Cyber-Cloud visual direction. No publication in Phase 1.

This order supersedes the June priorities below. Keep vanilla JS, Vite, GitHub Pages and both modes. Give visitors direct access to the work.

### 1. Align the profile and résumé

- [x] Confirm profile direction — Python development, backend engineering and AWS cloud security. Final-year B.E. Computer Science, expected August 2027, **9.1/10 CGPA**.
- [x] Update both modes with the confirmed details. Prioritize Python, AWS, SQL, Flask, Docker and Linux, with React and TypeScript on relevant projects.
- [x] Apply the confirmed availability to both modes and omit Edunet until its dates are confirmed.
- [x] Use one shared data module for both modes. Store profile, experience, education, credentials, projects and links as data. Keep rendering separate. Compare against the PDF before each release.
- [x] Replace third-year copy, generic title, rotating roles and stale availability messages across hero, contact, ticker, metadata and shell. Lead with Python, AWS security and backend work. Use “B.E. Computer Science, Class of 2027” and “View résumé”.
- [x] Add QSkill Python Developer Intern (Jan–Feb 2026). Show the Flask sentiment app and house-price model on 1,460+ records. Move **Smart India Hackathon 2025 — Top 5 National Finalist** to achievements.
- [x] Link [Google Cybersecurity Professional Certificate](https://www.coursera.org/account/accomplishments/specialization/N2W4XDKAPKSV) (August 2024) and [IBM Cybersecurity Fundamentals](https://www.credly.com/badges/19abfaf3-5d42-4331-95c1-ddc960059416) (February 2025).
- [ ] Confirm the public badge URL for Cisco Introduction to Cybersecurity (July 2025).

### 2. Put work first

Use this page order — introduction, featured projects, experience, skills, education and credentials, contact. Keep the navy and cyan theme. Use plain section titles and remove the simulated recruiter warnings. Replace skill percentages with tools linked to work that demonstrates them.

- [ ] [IAM-Hunter](https://github.com/VipulMadavi/IAM-Hunter) — show a sanitized sample finding, risk score and suggested action.
- [ ] [S3 Sentinel](https://github.com/VipulMadavi/S3-Sentinel) — show a sample bucket report. Correct the GitHub About text before featuring it.
- [x] [SignalPath](https://github.com/VipulMadavi/signal-path) — label it as an unfinished prototype with fictional data and separate enrichment. Include the [demo](https://signalpath-ai.vercel.app/).
- [ ] [MineControl](https://github.com/VipulMadavi/MineControl) — show EC2 server management through screenshots or a short walkthrough. The hosted app requires login.
- [x] Include [MarkRender](https://github.com/VipulMadavi/MarkRender), [SmartClaimr](https://github.com/VipulMadavi/SmartClaimr) and [AEStego](https://github.com/VipulMadavi/AEStego) under additional projects to cover the remaining work listed on Wellfound.
- [ ] For each, explain the problem, personal contribution, one engineering decision and a verifiable result. Add source links in both modes. Keep older work in a compact list, including [Library Analytics](https://github.com/VipulMadavi/Library-Analytics-DAVIS) and [Solar-Scheduler](https://github.com/VipulMadavi/Solar-Scheduler), which now have public repos.

### 3. Make both modes reliable

- [x] Start loading the chosen view immediately and offer retry and résumé links on module failure.
- [x] Provide static profile, résumé and contact links when JS is disabled. Keep any BIOS experience opt-in.
- [x] Fix terminal input rendering in both echo and unknown commands with textContent. Scroll the output log, put the header inside the window, support small screens and let Escape or clear cancel effects and restore the log layout.
- [x] Add a visible Terminal link, preserve both existing query URLs, add history and résumé access. Generate banner and help from the same command list. Align README examples.
- [x] Expose menu state with aria-expanded and support Escape and focus return.
- [ ] Finish reduced motion support in JS and CSS and remove clickable styling from inert elements.

### 4. Release checks

- [ ] Update flagged dev dependencies and lockfile, rerun npm audit and build from a clean install. Add automated checks for both modes, links and shared content before automating Pages deployment.
- [x] Add a dedicated 1200×630 social image with an absolute URL and canonical URL.
- [x] Correct README license badge to match LICENSE and remove the unsupported sub-second claim.
- [ ] Test narrow phones, short screens, keyboard-only use, reduced motion, long terminal output and direct section links. Check Lighthouse, PDF, social preview and deployment under /my-portfolio/.

Defer extra scroll effects, the blog feed, contact form and PWA until these checks pass.

## Current State (V1 — Live)
- ✅ GUI mode: Hero + Skills + Qualifications + Projects + Contact
- ✅ Terminal mode: `sys_info`, `projects`, `contact`, `hack`, `matrix`
- ✅ Network graph background effect
- ✅ Typing animation, glitch title, glassmorphism cards
- ✅ Mobile hamburger menu
- ✅ Blog link (Hashnode redirect)
- ✅ `prefers-reduced-motion` respected
- ✅ Focus-visible styles defined
- ✅ Font loading with `display=swap`
- ✅ OG meta tags present
- ✅ Deployed via GitHub Pages

---

## V1.5: Critical Fixes & Quick Wins

### Accessibility (CRITICAL — Do First)

| # | Task | Effort | Status |
|---|------|--------|--------|
| 1 | Add skip-to-content link (`<a href="#hero">Skip to content</a>` before nav) | 2 min | ✅ |
| 2 | Replace deprecated `clip: rect()` with `clip-path: inset()` in glitch animation | 5 min | ✅ |
| 3 | Remove `cursor: pointer` from project cards (not clickable yet) OR add links | 5 min | ✅ |
| 4 | Add `aria-current="page"` to active nav link via IntersectionObserver | 20 min | ✅ |
| 5 | Ensure all CTA buttons meet 44px min touch target on mobile | 5 min | ✅ |
| 6 | Bump `--text-secondary` from `#94a3b8` → `#a1b5cc` for safer AA contrast margin | 1 min | 🔲 |

### Quick Wins (< 1 hour each)

| # | Task | Effort | Status |
|---|------|--------|--------|
| 7 | Add GitHub links to project cards (biggest trust gap) | 15 min | ✅ |
| 8 | Add "Terminal Mode" button in GUI hero/nav (replace `?mode=shell` hack) | 10 min | 🔲 |
| 9 | Swap default Vite favicon for personal logo/initials | 10 min | ✅ |
| 10 | Add `target="_blank"` to terminal contact links | 2 min | ✅ |
| 11 | Create or remove `og-image.png` (referenced but missing from `/public`) | 10 min | ✅ |
| 12 | Preload hero font (Space Grotesk 700) — `<link rel="preload">` for LCP | 1 min | 🔲 |
| 13 | Command history in CLI (↑↓ arrow navigation) | 30 min | 🔲 |

---

## V2: UX Polish & Scroll Experience

### Scroll-Triggered Animations (HIGH impact, zero deps)

| # | Task | Approach | Status |
|---|------|----------|--------|
| 14 | Section reveal on scroll | CSS `animation-timeline: view()` + IntersectionObserver fallback | 🔲 |
| 15 | Skills progress bars animate on scroll-in (not page load) | IntersectionObserver sets widths | ✅ |
| 16 | Staggered project card entrance (50ms apart) | IntersectionObserver + `transition-delay` per card | 🔲 |
| 17 | Smooth `#app` fade-in after loader completes | `opacity: 0→1` transition on mount | 🔲 |

```css
/* Native scroll reveal (modern browsers) */
@keyframes reveal {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.section-pad {
  animation: reveal linear;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}
```

Fallback: IntersectionObserver + `.visible` class (~15 lines JS).

### Navigation UX

| # | Task | Status |
|---|------|--------|
| 18 | Active nav link highlight (scroll-tracked via IntersectionObserver) | ✅ |
| 19 | Back-to-top button (appears after 500px scroll) | 🔲 |
| 20 | Persist GUI/Terminal preference in `localStorage` | 🔲 |

### Project Cards Enhancement

| # | Task | Status |
|---|------|--------|
| 21 | Hover state shows "View Project →" CTA or GitHub icon | 🔲 |
| 22 | Add live demo links where applicable | 🔲 |
| 23 | Add thumbnail/screenshot previews | 🔲 |
| 24 | Show impact metrics (e.g., "National finalist from 50K+ teams") | 🔲 |
| 25 | Uncomment SOC Dashboard project when ready | 🔲 |

---

## V3: Boot Screen + CLI Overhaul

### Phase 1 — Boot Screen (Priority: HIGH)
- [ ] BIOS/GRUB bootloader screen as entry point
- [ ] Options: `Cloud OS (GUI)` or `System Shell (CLI)`
- [ ] Default: GUI auto-boots in 5s if no keypress
- [ ] Keyboard navigation (arrow keys + Enter)
- [ ] Replace `?mode=shell` URL hack with proper boot selection

### Phase 2 — CLI Command Expansion

| Command | Description | Status |
| :--- | :--- | :--- |
| `help` | List commands | ✅ Done |
| `sys_info` | About Me + Education + Certs | ✅ Done |
| `projects` | Projects w/ GitHub links | ✅ Done |
| `contact` | Social links | ✅ Done |
| `about` | Short bio | 🔲 New |
| `skills` | Security, Programming, Tools | 🔲 New |
| `experience` | Training & Internship | 🔲 New (extract from sys_info) |
| `education` | Degree & College | 🔲 New (extract from sys_info) |
| `certs` | Certifications list | 🔲 New (extract from sys_info) |
| `blog` | Open blog in new tab | 🔲 New |
| `resume` | Open/download resume | 🔲 New |
| `whoami` | One-liner identity | 🔲 New |
| `gui` | Switch to GUI | ✅ Done |
| `clear` | Clear screen | ✅ Done |

### Phase 3 — Terminal Visual Polish
- [ ] ASCII art banner on startup (replace current AWS-style)
- [ ] Faster typing speed / instant mode toggle
- [ ] Tab autocomplete
- [ ] Touch-friendly input on mobile (larger font, better padding)

---

## V4: Content & Conversion

### Contact & CTA

| # | Task | Status |
|---|------|--------|
| 26 | Contact form (Formspree/EmailJS) instead of just links | 🔲 |
| 27 | Floating "Available for Internships" badge | 🔲 |
| 28 | Download resume with analytics tracking (optional) | 🔲 |

### Blog Integration

- [ ] Fetch Hashnode RSS via API
- [ ] Render as glassmorphism cards in `src/gui/components/blog.js`
- [ ] Show latest 3-4 posts (title + date + read time)
- [ ] Fallback: static card linking to blog if API fails

### Social Proof

- [ ] Testimonials/recommendations section (even 1-2 LinkedIn recs)
- [ ] Live GitHub activity feed (fetch recent commits via GitHub API)

---

## V5: Performance & SEO

| # | Task | Status |
|---|------|--------|
| 29 | Lazy-load network graph canvas (only init when visible) | 🔲 |
| 30 | Add `robots.txt` and `sitemap.xml` | 🔲 |
| 31 | Lighthouse audit → target 90+ all categories | 🔲 |
| 32 | Page transition animations between sections | 🔲 |
| 33 | Fix ticker covering footer on small viewports (use `margin-bottom` on `main`) | 🔲 |

---

## Backlog / Ambitious Ideas

| # | Idea | Category |
|---|------|----------|
| 34 | Interactive project case studies (click card → expand to full challenge/solution/result) | Content |
| 35 | 3D terminal boot effect (CSS perspective flip from boot to chosen mode) | Visual |
| 36 | Dark/light theme toggle | Accessibility |
| 37 | PWA support (`manifest.json` + service worker for offline) | Performance |
| 38 | Easter eggs (`konami` code, `sudo rm -rf /` joke, more hack-style commands) | Fun |
| 39 | Analytics (Plausible/Umami — privacy-friendly) | Insights |
| 40 | i18n — Hindi/Marathi toggle for local reach | Niche |
| 41 | Animated section transitions with IntersectionObserver + CSS transforms | Visual |

---

## Mobile & Responsive (Ongoing)

### Done
- [x] Hamburger menu with slide animation
- [x] Auto-close nav on link click
- [x] Grid collapses to single column

### Remaining
- [ ] Hero title: `4.5rem` → `2.5rem` on mobile ✅ (already in CSS)
- [ ] Grid min-width: `350px` → `280px` for narrow phones
- [ ] Buttons: full width on small screens ✅ (already in CSS)
- [ ] Terminal: touch-friendly input, larger font on mobile
- [ ] Test on actual devices (not just DevTools)
- [ ] Ticker: ensure it doesn't overlap content on short viewports

---

## Architecture Notes

```
index.html → main.js → [GUI | Terminal] (dynamic import)
                                  → network-graph.js (background)
```

- No framework — vanilla JS + Vite
- Keep it lean. No React/Vue unless project grows significantly.
- CSS: `style.css` (shared) + `gui.css` + `terminal.css`
- Deploy: `gh-pages` branch via `npm run deploy`
- Scroll animations: prefer native CSS `animation-timeline` with JS fallback

---

## June 2026 priority order (historical)

### Immediate (this week)
1. ✅ Skip-to-content link (accessibility)
2. ✅ GitHub links on project cards (trust signal)
3. 🔲 Terminal Mode button in GUI (discoverability) — deferred
4. ✅ Fix deprecated `clip` → `clip-path`
5. ✅ OG image: create or remove broken reference

### Short-term (next 2 weeks)
6. 🔨 Scroll-triggered section reveals
7. 🔨 Progress bars animate on scroll
8. 🔨 Active nav link highlight
9. 🔨 Project card hover CTA + GitHub icons
10. 🔨 Command history in terminal

### Medium-term (month)
11. 📦 Boot screen (wow factor, replaces URL hack)
12. 📦 CLI command expansion (content parity with GUI)
13. 📦 Contact form integration
14. 📦 Blog API integration

### Long-term
15. 🎯 Case studies / detailed project pages
16. 🎯 SEO + Lighthouse pass
17. 🎯 PWA + offline support
