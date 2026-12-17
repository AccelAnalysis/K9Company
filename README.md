# K9_StartUp

Interactive, single-page setup guide for Stanley Krawec's Virginia LLC (working K9 services) and Florida operations, prepared by Accel Analysis.

- App: `site/` (static HTML, CSS, JS; no build step). Open `site/index.html` locally or serve the folder.
- Deploy: `.github/workflows/pages.yml` publishes `site/` to GitHub Pages on every push to `main`.
- Steps: Virginia SCC filing, IRS EIN, Virginia Tax, local county/city license (auto-detects the locality and swaps the official portal link), Florida foreign LLC, FBI search and detection contracting, then a summary with copy and print.
- Answers are stored only in the browser's localStorage.

Business and operational guidance, not legal or tax advice.
