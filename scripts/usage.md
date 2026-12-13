# How to run these scripts

In the terminal:

```bash
node scripts/copy-404.js assets-1
node scripts/make-dark-webp.js
node scripts/pin-assets.js assets-1
node scripts/check-cdn-assets.js
---
# one webp only, viewport shot
node scripts/capture-project.js https://myapp.vercel.app myapp --single

# full-page, keep png too
node scripts/capture-project.js https://myapp.vercel.app myapp --full --png

```

You put `node scripts/<name_of_script>`
