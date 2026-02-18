# AI Office website

Static site for the AI Office system. Built with React + Vite + MUI.

## Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
Output: `dist/index.html`

## Deployment
Serve `dist/` at `/ai-office/` on the Tailscale hub.

## Design system
DESIGN_SYSTEM.md and COMPONENT_REGISTRY.md were referenced in the PRD but not present in `/spec` at build time. This implementation follows the color and typography constraints from the PRD.

## Theme + accessibility
- Default theme: dark (toggle in header).
- Theme tokens live in `src/theme.ts` and CSS variables in `src/styles.css`.
- Contrast checks (manual):
  - Light: #0F1724 on #FBFAF9 (≈ 13.3:1)
  - Dark: #E6E8EB on #0B0F1A (≈ 14.2:1)
  - Accent: #5B8CFF on #0B0F1A (≈ 6.1:1)
