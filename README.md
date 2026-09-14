# Cogpit website

Landing site for [Cogpit](https://github.com/gentritbiba/cogpit), the open-source workspace for Claude Code, OpenAI Codex, and GitHub Copilot CLI.

Built with Astro and Tailwind CSS. Lucide React icons render at build time. Small browser scripts handle screenshot tabs, image expansion, mobile navigation, and command copying; no React islands hydrate on the page.

## Development

```sh
bun install
bun run dev
```

The local site runs at `http://localhost:4321`.

## Build

```sh
bun run build
bun run preview
```

Run `bun run check` for Astro and TypeScript diagnostics. TypeScript stays on 5.9 because Astro's checker requires its JavaScript compiler API.

## Product content and visual source

The September 14, 2026 refresh follows Cogpit's [README](https://github.com/gentritbiba/cogpit/blob/master/README.md), [usage guide](https://github.com/gentritbiba/cogpit/blob/master/docs/usage.md), and `src/index.css`. The source checkout used was `/Users/gentritbiba/agent-window`.

- Geist and Geist Mono, served locally through Fontsource.
- Neutral dark-theme tokens copied from the application: background `oklch(0.105 0 0)`, card `oklch(0.13 0 0)`, border `oklch(0.24 0 0)`, text and primary `oklch(0.985 0 0)`, muted text `oklch(0.708 0 0)`.
- The current white Cogpit mark and touch icon come from the application's `public/` directory.
- Anthropic and OpenAI marks come from Cogpit's `src/lib/agents/brandIcons.tsx`. Copilot and GitHub marks come from [GitHub's Octicons](https://primer.style/octicons/icon/copilot-24/), with the MIT notice in `public/licenses/octicons.txt`. `BrandIcon.astro` renders these SVG paths locally.
- Four README captures in `src/assets/` show the real application with demo sessions and sample project data. Astro produces responsive WebP images. Replace the source PNGs when capturing an updated interface.
- `public/social-preview.png` comes from the application's `marketing/assets/cogpit-devto-cover.png`.

Keep product claims aligned with the current README and each CLI's supported controls. Avoid hard-coded release versions or model names. The release buttons point to GitHub's `/releases/latest` page. Guest sharing, goals, MCP selection, and history controls differ by agent; `/providers` documents those differences.

The existing `/providers`, `/teams`, `/branching`, and `/network` routes are retained. All pages use the same neutral theme. The original cog idea is preserved as two silver gear trains around the hero. On mobile, the cogs stay fixed along the viewport edges as the page scrolls. Gear spacing, phase, and opposite rotation speeds derive from their tooth counts. Motion pauses offscreen or in background tabs, respects reduced-motion preferences, and has a pause control. The previous UI mockups, old screenshots, and blue logo were removed.

## Hosting

The static output is `dist/`. Pushes to `main` deploy through the repository's connected Git integrations: Vercel, and Cloudflare Workers Builds for the `cogpit-site` Worker that `wrangler.jsonc` configures. The canonical URL is `https://cogpit.dev`. No local `wrangler deploy` is needed.

All fonts and screenshots load from the site. GitHub documentation, source, and release links are outbound navigation. No analytics, remote font request, or release API call is needed to render the site.
