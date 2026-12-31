# RENRIVAL — Brutalist Sci-Fi & Dystopian Architecture Archive

A dark-museum art gallery and architectural editorial journal built with pure HTML, CSS, and JavaScript—ready to publish directly on **GitHub Pages** with zero build steps.

## Structure

```text
.
├── .nojekyll             # Ensures GitHub Pages serves static files directly
├── index.html            # Main exhibition, gallery, journal, about & contact
├── css/
│   └── styles.css        # Obsidian/anthracite museum design system & modals
├── js/
│   ├── artworks-inline.js # Embedded fallback data for the 6 starter artworks
│   ├── data.js            # All site config, artworks, and blog essays (edit here!)
│   └── main.js            # Gallery filters, zoomable lightbox, essay reader & form
└── assets/
    ├── favicon.svg        # Architectural monogram favicon
    └── artworks/          # Gallery plates (.jpg)
```

## Customizing Content

Everything you need to personalize lives inside [`js/data.js`](./js/data.js):

- **Email, Social Links & Contact Form**: Update `site.email`, `site.socials`, and optionally paste a [Formspree](https://formspree.io/) URL into `site.formspreeEndpoint` to receive live form submissions without a backend.
- **Artworks**: Place new `.webp` or `.jpg` files in `assets/artworks/` and add entries to the `artworks` array. Set `layout` to `"wide"` (landscape) or `"tall"` (portrait) for museum wall rhythm.
- **Journal Essays**: Add entries to the `essays` array using `{ type: "p" | "h2" | "quote", text: "..." }` blocks.

## Publishing on GitHub Pages

1. Upload all files and folders in this directory to the root of your GitHub repository.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select your default branch (`main`) and folder (`/ (root)`), then click **Save**.
5. Within 1–2 minutes your site will be live at `https://<your-username>.github.io/<repo-name>/` (or `https://<your-username>.github.io/` if the repository is named `<your-username>.github.io`).
