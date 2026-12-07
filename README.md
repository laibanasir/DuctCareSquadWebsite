# Duct Care Squad website

A fast static site: plain HTML, CSS and JavaScript. No build step, nothing to install.

## Put it live on GitHub Pages (free)

1. Create a new repository on GitHub (for example `ductcaresquad`), set to Public.
2. Click **Add file > Upload files**, drag in **everything from this folder** (including the `assets` folder and the hidden `.nojekyll` file), and commit.
3. Go to **Settings > Pages**, set **Source** to "Deploy from a branch", pick the `main` branch and the `/ (root)` folder, then Save.
4. After about a minute your site is live at `https://YOUR-USERNAME.github.io/ductcaresquad/`.
5. For `www.ductcaresquad.com`: in **Settings > Pages > Custom domain** type `www.ductcaresquad.com`, then at your domain registrar add a CNAME record for `www` pointing to `YOUR-USERNAME.github.io`. Tick "Enforce HTTPS" once it appears.

## Pages

| File | Region | WhatsApp / phone |
|---|---|---|
| `index.html` | Ontario (home, shows the region popup once) | +1 437-889-9124 |
| `alberta.html` | Alberta | +1 587-882-8034 |
| `saskatchewan.html` | Saskatchewan | +1 587-882-8034 |
| `british-columbia.html` | British Columbia | +1 587-882-8034 |
| `manitoba.html` | Manitoba | +1 587-882-8034 |
| `saskatoon-regina.html` | Saskatoon and Regina | +1 587-882-8034 |

Plans: Ontario $99 / $210 / $310. Every other region $149 / $280 / $390.
The booking form opens WhatsApp with a pre-filled message to the number for that region.

## Easy edits

- **Email:** `ductcaresquad@gmail.com` (search and replace in the HTML files to change it).
- **Socials:** `facebook.com/ductcaresquad` and `instagram.com/ductcaresquad`. Replace if your handles differ.
- **Reviews:** add real customer reviews in `assets/reviews.js` (instructions at the top of the file). Until then the site shows a "Be our first review" card.
- **Photos:** swap any file in `assets/img/` with a new picture of the same name (`service-*.jpg`, `ba-*.jpg`).
- **Domain:** canonical links, the sitemap and the social preview use `https://www.ductcaresquad.com`.

## Folder map

```
index.html + 5 region pages
assets/style.css    all styling (brand colors are CSS variables at the top)
assets/main.js      menu, region popup, form to WhatsApp, reviews
assets/reviews.js   your real customer reviews
assets/img/         logos, service photos, before/after photos, social preview
assets/favicon*     favicon, app icons, manifest
robots.txt, sitemap.xml, .nojekyll
```

## Brand

Deep Teal `#0B3C49`, Brass `#C9A24A`, Mist `#EAF2F0`, Ink `#0A1A20`. Fonts: Sora (headings) and Manrope (body), loaded from Google Fonts.
