# AikuPrint

Static site (plain HTML/CSS/JS) for the 3D-printed items sold on Yaga. Hosting: GitHub Pages, no build step.

## Files
- `index.html` home page, `tooted.html` product list with filters
- `data/products.json` all products (title, price, category, type, images, Yaga link)
- `assets/config.js` site name and **contact e-mail** (empty = visitors are sent to Yaga messages)
- `scripts/raw.txt` + `scripts/build_data.py` regenerate `products.json`

## Publish
1. Create a new GitHub repo (e.g. `aikuhome-3d`) and upload all files.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Optional: point a domain at it (Settings → Pages → Custom domain).
