# Hostinger handoff

This project builds to a static website and does **not** need Java.

## What to give the hosting contact
- `fbvp-hostinger-upload.zip` — ready-to-upload website files
- This instruction file

## How they should deploy it in Hostinger
1. Log in to Hostinger hPanel.
2. Open **File Manager** for the target domain.
3. Go to the site's root folder, usually `public_html`.
4. Remove or back up any old site files in `public_html`.
5. Upload the contents of the prepared package into `public_html`.
6. Confirm these files exist in `public_html` after upload:
   - `index.html`
   - `.htaccess`
   - `assets/` folder
7. Visit the live domain and test:
   - home page loads
   - page refresh works
   - `/admin-login` loads directly
   - contact form submits

## Important note
This is a React single-page app. The `.htaccess` file is required so direct visits and refreshes on routes like `/admin-login` or `/admin` load correctly on Hostinger.

## If they upload from source instead of the ready package
Run:

```bash
npm install
npm run build
```

Then upload **everything inside `dist/`** to `public_html`, and make sure the `.htaccess` file is included.
