# Transportation LCA Simulator

A web-based simulator for the cradle-to-grave greenhouse gas emissions of passenger and freight vehicles in Canada and the United States. It covers vehicle and battery manufacturing, fuel and electricity production, tailpipe emissions, and maintenance with end-of-life. You can build scenarios and explore them in interactive charts.

**Live site:** https://zahid3719.github.io/transport-lca-simulator/

- Runs entirely in the browser: no server, and no user data is collected.
- **Built only on open data:** the Canadian Open Government Licence (ECCC, Clean Fuel Regulations), U.S. Government public-domain works (EPA eGRID, DOE, AFDC), and Creative Commons research. Values with no open source are labelled **Assumption** in the tool. See [DATA-SOURCES.md](DATA-SOURCES.md).
- Search 2,967 real vehicles (NRCan Fuel Consumption Ratings, model years 2012–2026) to use their official fuel or electricity ratings.
- Includes a guided tutorial, a how-to guide and a glossary.
- Results are screening-level estimates, not a certified ISO 14040/44 LCA.

## Files
| File | Purpose |
|---|---|
| `index.html` | The web page |
| `app.js` | Calculation engine, emission factors and source registry (`SOURCES`, `PSRC`, `GSRC`) |
| `vehicles.json` | 2,967 vehicles from NRCan Fuel Consumption Ratings (2012–2026), used by the vehicle search |
| `plotly-2.35.2.min.js` | Charting library (MIT licence, self-hosted) |
| `factors.test.mjs` | Automated checks: data ranges, source tags, fuel factor derivation |
| `DATA-SOURCES.md` | Every default value with its source and licence |
| `.github/workflows/deploy.yml` | Runs the tests on every change |
| `_headers`, `vercel.json` | Security headers for Netlify, Cloudflare Pages and Vercel |

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
node --test factors.test.mjs
```

## Updating data
Emission factors and their sources live at the top of `app.js`. When you change a value, update its source tag and note, and bump `DATA_VERSION`. The tests fail if a default value has no valid source tag.

## Licence
Code: © 2026 Zahid3719. All rights reserved. No reuse without written permission (see [LICENSE](LICENSE)). Data (including `vehicles.json`, from NRCan): each source keeps its own open licence; see [DATA-SOURCES.md](DATA-SOURCES.md). The Plotly chart library is used under its MIT licence.

Contains information licensed under the Open Government Licence – Canada.

Independent tool. It is not affiliated with or endorsed by ECCC, the U.S. EPA, the U.S. DOE, Argonne National Laboratory, or any cited author.
