# PS5 Homebrew & Mods Directory

Minimalist dark-mode static directory of open-source PS5 homebrew, mods, emulators, ports, and documentation links.

## What's inside

- `index.html` &mdash; single-page frontend
- `styles.css` &mdash; dark-mode styles (zero dependencies)
- `app.js` &mdash; client-side search, category tabs, firmware chips, copy-to-clipboard
- `links.json` &mdash; curated link data (name, url, category, fw_range, status, verified_date, notes)
- `README.md` &mdash; this file
- `CHANGELOG.md` &mdash; release history

## Data policy

Only open-source repositories and official documentation are listed. No piracy, warez, BIOS dumps, or console keys. Each entry records a `verified_date`; entries that cannot be verified are omitted and tracked separately.

## Cloudflare Pages deployment

### Option 1: Git auto-deploy (recommended)

1. Push this folder to a GitHub/GitLab repository.
2. In Cloudflare Pages, create a new project and connect the repository.
3. Set the production branch to `main`.
4. Build settings: leave blank (this is a static site; no build command needed).
5. Deploy &mdash; Pages serves `index.html` at the root automatically.

### Option 2: Direct upload

1. Zip the folder contents (index.html, styles.css, app.js, links.json).
2. In Cloudflare Pages, go to your project &rarr; Deployments &rarr; Upload assets.
3. Upload the zip. Cloudflare Pages extracts and serves it immediately.

## Local development

Open `index.html` directly in a browser, or serve with any static file server:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## License

Directory itself is unlicensed public domain. Linked projects retain their own licenses.
