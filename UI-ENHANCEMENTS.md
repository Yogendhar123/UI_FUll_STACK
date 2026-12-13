# Portfolio UI enhancement notes

## What changed
- Reworked the Projects section into responsive visual cards with domain-specific, locally bundled SVG artwork for civic technology, insurance, analytics, food intelligence, telecom, agentic AI, utilities, document intelligence, cloud services, education, logistics, document comparison and finance.
- Added project search, enterprise/personal tabs, responsive layouts, hover states, technology tags and clearer outbound-link behavior. Items without a public project URL are explicitly labelled as enterprise delivery rather than showing a dead link.
- Refined the shared card treatment, section backgrounds, section kickers, focus-visible states and mobile image proportions.
- Reworked certification cards into a consistent responsive grid and added the Microsoft GitHub Copilot credential, certificate preview, credential ID, certification number, Microsoft Learn verification link and downloadable PDF.
- Kept the existing React/Vite/TypeScript architecture, theme provider, navigation and existing portfolio content.

## Run locally
```bash
npm install
npm run dev
```

## Validation
The changed TSX/TypeScript files were syntax-transpiled successfully. A full `npm run typecheck` / `npm run build` could not be completed in this environment because package installation did not finish and the local `node_modules` directory was incomplete. Run both commands after a successful `npm install` before deployment.
