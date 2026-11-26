# Transportation LCA Simulator: deployment guide

This is a static website. All the calculations run in the visitor's browser, so you don't need a server, database or backend. Any static host can serve it.

```
tlca-simulator/
├── index.html                     page
├── assets/app.js                  simulator logic and emission factors
├── assets/plotly-2.35.2.min.js    charting library (self-hosted, MIT licence)
├── favicon.svg
├── _headers                       security headers for Netlify / Cloudflare Pages
└── vercel.json                    security headers for Vercel
```

Test it locally first:

```bash
cd tlca-simulator
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Option 1: Netlify (easiest, free)
1. Go to app.netlify.com/drop.
2. Drag the `tlca-simulator` folder onto the page.
3. You get a live HTTPS link in seconds. The `_headers` file is applied automatically.
4. Optional: under **Domain management**, add your own domain (for example `lca.yourcompany.ca`).

## Option 2: Cloudflare Pages (free, fast in Canada and the US)
1. Go to dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Upload the folder and deploy. `_headers` is applied automatically.
3. Optional: to restrict who can see it (for example, staff only), put it behind **Cloudflare Access**. That adds a sign-in without any code changes.

## Option 3: GitHub Pages (free, version-controlled)
1. Create a GitHub repository and push the folder's contents to it.
2. Go to **Settings** → **Pages** → **Deploy from branch** → `main` / root.
3. The site goes live at `https://<user>.github.io/<repo>/`.
4. Note: GitHub Pages ignores `_headers`. The page already carries its content security policy in a `<meta>` tag, so the main protection still applies.

## Option 4: Vercel
1. Install the CLI with `npm i -g vercel`, then run `vercel` inside the folder. You can also import the GitHub repository at vercel.com.
2. `vercel.json` applies the security headers.

## Option 5: Your organization's cloud
- **AWS:** S3 bucket (private) + CloudFront with Origin Access Control. Add the headers from `_headers` as a CloudFront response-headers policy.
- **Azure:** Static Web Apps. Put the headers in `staticwebapp.config.json` under `globalHeaders`.
- **Google Cloud:** Firebase Hosting. Put the headers in the `headers` section of `firebase.json`.
- **Canadian data residency:** choose a Canadian region (AWS ca-central-1, Azure Canada Central or Canada East, GCP northamerica-northeast1). This matters only if you later add user accounts or stored data.

---

## Security already in place
- **Content Security Policy:** only the site's own scripts can run. There are no third-party scripts and no outbound data connections. Google Fonts is the only external resource.
- **No user data leaves the browser.** Scenarios are saved only in the visitor's own browser (localStorage).
- **User input is escaped** before it's displayed, which prevents injection.
- **Headers:** HSTS, nosniff, a strict referrer policy, a permissions policy, and `frame-ancestors 'none'` (prevents clickjacking).

**Optional for maximum privacy:** self-host the fonts. Download Source Serif 4 and Inter, put them in `assets/`, use `@font-face`, then remove `fonts.googleapis.com` and `fonts.gstatic.com` from the CSP.

## When you add accounts or a database later
- Use a managed sign-in service (Auth0, Clerk, Cognito, Entra ID). Don't build your own.
- Validate every input on the server. Make sure users can reach only their own records, and encrypt data at rest.
- Keep emission factors in a version-controlled file, and record the factor version used with each saved result.
- Turn on Dependabot or `npm audit`, and get a security review before a public launch.

## Updating
Edit `assets/app.js` (emission factors are near the top: `CA`, `US`, `PRESETS`, `GDEF`), then re-upload the folder or push to Git.
