# How to run these scripts

In the terminal you put `node scripts/<name_of_script>`

```bash
# hand the prerendered 404 to the Cloudflare adapter (auto-runs as postbuild)
node scripts/copy-404.js

# make-webp.js ---------------------------------------------------------
node scripts/make-dark-webp.js static/images/photo.png ## one image → photo.webp next to the original
node scripts/make-dark-webp.js static/images/ ## a whole folder → a .webp beside each image
## custom quality + collect output into one folder
node scripts/make-dark-webp.js static/images/ -q 82 -o static/images/webp
## recreate a dark variant of the busy bat image
node scripts/make-dark-webp.js busybatleopard.webp --dark --suffix -dark
## see what it would do without writing anything
node scripts/make-dark-webp.js static/images/ --dry-run

# bulk-rewrite the portfolio-assets CDN ref across src/ (pass the new ref)
node scripts/pin-assets.js assets-1

# verify every jsDelivr URL in src/ resolves (exits 1 on any 404)
node scripts/check-cdn-assets.js
---
# compress every .glb model in place (add --dry-run first to preview)
node scripts/compress-models.mjs
node scripts/compress-models.mjs --dry-run
node scripts/compress-models.mjs --dir static/threejayess --texture-size 1024

# wrap oklch(from …) colors in @supports fallbacks
node scripts/add-relative-color-fallbacks.mjs         # preview
node scripts/add-relative-color-fallbacks.mjs --write  # apply

# convert the listed .ttf fonts in static/fonts to .woff2 (edit the files array for other fonts)
node scripts/convert-fonts.mjs

# screenshot a live site → static/projects/<id>/*.webp (needs: pnpm add -D playwright-core)
node scripts/capture-project.js https://myapp.vercel.app myapp --single
node scripts/capture-project.js https://myapp.vercel.app myapp --full --png
## options: --width 1440 --height 900 --full --settle 1500 --channel msedge
##          --hide "sel1,sel2" --png --single --out static/projects

```
