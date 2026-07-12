# Documentation Audit — Cogpit site refresh

## Summary

The landing site was repositioned from a Claude-only monitoring dashboard to a concise control-room experience for Claude Code and OpenAI Codex.

## Result

Documentation updated as part of the change.

## Files reviewed

- `README.md`
- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`
- `src/pages/providers.astro`
- `src/pages/network.astro`
- `src/pages/teams.astro`

## Notes

- Replaced the Astro starter README with project-specific development and build guidance.
- Added provider-neutral metadata and a dedicated provider deep dive.
- Removed obsolete homepage claims and reduced homepage content density.
- Product copy avoids hard-coded model names because Cogpit discovers runtime capabilities dynamically.
