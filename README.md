# Transportation LCA Simulator

A web-based simulator for the cradle-to-grave greenhouse gas emissions of passenger and freight vehicles in Canada and the United States. It covers vehicle and battery manufacturing, fuel and electricity production, tailpipe emissions, and maintenance with end-of-life. You can build scenarios and explore them in interactive charts.

- Runs entirely in the browser: no server, and no user data is collected.
- Grid data: ECCC (Canada) and EPA eGRID2023 (US). Vehicle defaults are based on Argonne R&D GREET.
- Results are screening-level estimates, not a certified ISO 14040/44 LCA.

## Project layout
| Path | Purpose |
|---|---|
| `site/` | The website that gets deployed |
| `site/assets/app.js` | Calculation engine and emission factors |
| `tests/` | Automated checks, run on every push |
| `.github/workflows/deploy.yml` | Tests, then deploys to GitHub Pages |

## Run locally
```bash
python3 -m http.server 8000 --directory site
# open http://localhost:8000
node --test tests/*.test.mjs
```

## Deployment
Every push to `main` runs the tests and, if they pass, publishes `site/` to GitHub Pages. Pull requests run the tests only. See `DEPLOYMENT.md` for other hosts (Netlify, Cloudflare Pages, Vercel, AWS, Azure).
