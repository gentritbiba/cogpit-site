# Cogpit website refresh, 2026-09-14

Updated the homepage and the existing provider, subagent, branching, and remote-access routes against `/Users/gentritbiba/agent-window/README.md`, `docs/usage.md`, and the current application theme and brand code.

The site now uses Cogpit's neutral dark palette, Geist fonts, white Cogpit mark, and real September 9 README captures with demo data. It covers all three agent CLIs, the shared browser, GitHub/ClickUp/Vercel panels, current history controls, remote access, and supported installers. All screenshots and fonts are local assets; screenshots have responsive WebP outputs.

The original gear idea is retained as two interlocking trains. Tooth counts determine pitch, starting phase, and relative speed, with opposite directions at every connection. The mobile background stays fixed as the page scrolls. There is a pause control, reduced-motion support, and suspension while the document is hidden. The green badge dot was removed.

Anthropic and OpenAI SVG paths match Cogpit's `src/lib/agents/brandIcons.tsx` exactly. Copilot and GitHub paths match GitHub's official Octicons source exactly. Source links and the Octicons license are documented in the README and `public/licenses/octicons.txt`.

## Verification

- `bun run check`: 13 files, zero errors, warnings, or hints.
- `bun run build`: all five static routes generated successfully, with responsive image optimization.
- `git diff --check`: clean.
- Built HTML link audit: all internal pages, anchors, and linked screenshot assets resolve to generated files.
- Production preview tested with the task-owned `site-refresh` agent-browser session on `http://127.0.0.1:4321`.
- All five routes checked for correct title, one H1, loaded images, and horizontal overflow. Homepage checked at 320, 390, 768, and 1440 pixels; supporting pages checked at desktop/tablet and 390 pixels. No page overflow found. The provider comparison table has its own scroll region on small screens.
- axe-core WCAG 2 A/AA and WCAG 2.1 A/AA scans: zero detected violations on all five routes. The homepage was rechecked on mobile after the final icon and fixed-background changes. Automated scans do not establish full accessibility conformance.
- All four screenshot panels activate and load their images. Arrow/Home navigation switches tabs. Expanded screenshot closes with Escape and returns focus to its link. Mobile screenshots pan at 900px inside the dialog, with the close control in view.
- Mobile navigation opens, closes with Escape, and returns focus to its toggle. FAQ expansion checked.
- Gear animation runs with 72s, 36s, 42s, and 27s durations for 24, 12, 14, and 9 teeth. Opposite direction and pause/resume states verified in computed styles. Reduced motion produces zero animations. The final mobile background stays at viewport top 0 after scrolling 1180px and continues running.
- Production homepage made zero external resource requests and hydrated zero React islands.
- The managed test browser denied clipboard writes. The command button displayed its honest manual-copy fallback; successful system-clipboard copying was not verified in this environment.
- React Doctor returned an empty diagnostics array. Its score was 40 despite no reported issues; that score was not used as a gate for this Astro site. Astro checks and runtime verification provide the relevant validation.

## Cleanup and release state

Temporary development and production-preview processes were stopped. No listener remains on port 4321, and the `site-refresh` browser is closed. Old mock components, obsolete screenshots/GIFs, and unused styling helpers were removed. No commit, push, PR, or deployment was performed. Hosting account and live origin mapping remain unverified in the deployment registry.

## Screenshots

![Desktop hero](desktop.png)

![Mobile hero](mobile.png)

![Fixed mobile cog background after scrolling](mobile-scroll.png)

![Full homepage](full-page.png)
