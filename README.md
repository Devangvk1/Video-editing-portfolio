# Devang v.k — Video Editor & Colourist (Portfolio)

A static, single-page portfolio website. No build step or dependencies — just HTML, CSS and JavaScript.

## Structure

```
.
├── index.html        # Page markup
├── css/style.css     # All styles
├── js/main.js        # Filters, video pop-up, contact form
├── images/           # Thumbnails and portrait (add your own)
└── README.md
```

## Images to add

Place these files in the `images/` folder (the page works without them, it just shows placeholders):

| File | Used for |
| --- | --- |
| `reel.jpg` | Showreel thumbnail (hero) |
| `video1.jpg` … `video6.jpg` | Portfolio card thumbnails |
| `image1.jpeg` | About-section portrait |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## Editing videos

Each portfolio card in `index.html` has a `data-video` attribute. Paste a Google Drive share link (it is converted to an embeddable link automatically), or a YouTube/Vimeo embed URL. Use `data-cat` (`social`, `cinematic` or `colour`) to control the filter category.
