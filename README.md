# Shubham Samarth · Portfolio

One-page static portfolio for GitHub Pages. Plain HTML, CSS and a little vanilla JS: no framework, no build step.

```
index.html          the whole page (all copy lives here)
css/styles.css      styles; light and dark colour tokens are at the top
js/theme.js         theme toggle (choice saved in localStorage as "theme")
assets/             resume PDF, favicon.svg, og-image.png
.nojekyll           tells Pages to serve files as they are
```

## Edit content

- **Text:** edit `index.html`. Every fact must come from the resume.
- **Resume:** replace `assets/Shubham_Samarth_Java_Full_Stack_Developer.pdf`, keeping the same file name.
- **Colours:** change the custom properties in the first two rules of `css/styles.css` (`:root` for light, `html[data-theme="dark"]` for dark).
- **No-flash theme:** the small inline script at the top of `<head>` in `index.html` sets the theme before the page paints. Keep it there, before the stylesheet.

Preview locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

1. Push to `main`.
2. On GitHub, open the repo, then **Settings → Pages → Source: Deploy from a branch**, and pick `main` / `(root)`.
3. Wait for the Pages build to finish, open the URL, and check both themes and a 390px-wide window.

All paths are relative, so the site works as a user site (`samarthshubham.github.io`) or as a project site (`/portfolio/`).
