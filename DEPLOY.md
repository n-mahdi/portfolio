# Publishing your portfolio

The site is a static export. `npm run build` writes the finished site to `dist/`.

## Option A: Vercel (fastest, ~2 min)
```powershell
npx vercel login
npx vercel --prod
```
Then set the real URL in `src/data/site.ts` (`url`) or as env var `NEXT_PUBLIC_SITE_URL`, and redeploy.

## Option B: GitHub Pages (auto-deploys on every push)
1. Create a repo named `<your-username>.github.io` and push this folder to `main`.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. Repo Settings > Variables: add `SITE_URL` = `https://<your-username>.github.io`.
   (A repo with a different name needs a `basePath` in `next.config.js`.)

## Before you share the link
- Add your LinkedIn / GitHub URLs in `src/data/site.ts` (blank = icon hidden).
- Replace `public/Nur_Al_Mahdi_Resume.pdf` with your own resume if you prefer.
  The included one is generated from the site's content (`resume-source/resume.html`).
- Original full-size photos/videos are kept in `media-originals/` (git-ignored).
