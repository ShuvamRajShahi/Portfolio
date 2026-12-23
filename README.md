# shuvamrajshahi.com.np

Personal portfolio. Plain HTML/CSS/JS, hosted on GitHub Pages (`main` branch) behind Cloudflare.

## Structure

| Path | What it is |
|---|---|
| `index.html` | The single-page portfolio |
| `assets/css/style.css` | Hand-written theme styles (6 themes, 3 layouts, cursor) |
| `assets/css/tailwind.css` | **Generated** Tailwind utilities - do not edit |
| `assets/js/theme-init.js` | Applies the saved theme before first paint |
| `assets/js/script.js` | Design-controls panel, mobile menu, nav highlighting, cursor |
| `src/tailwind.input.css` | Tailwind source |
| `404.html` | Not-found page |
| `about.html`, `portfolio.html`, `contact.html`, `reviews.html` | Redirects from the old multi-page site |

## Editing

```bash
npm install          # once
npm run watch        # while editing - rebuilds tailwind.css on save
npm run build        # before committing - minified build
```

If you add a Tailwind class in the HTML or JS, run `npm run build` and commit `assets/css/tailwind.css` too,
otherwise the class will not exist on the live site.
