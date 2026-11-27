# Cazera Designs

Website for Cazera Designs: web design, development, SEO and digital marketing.

Four static pages (`index.html`, `services.html`, `about.html`, `contact.html`, plus `privacy.html`) built from one shared shell in `tools/build.py`:

```
python3 tools/build.py
```

Design system, motion and moments come from the tasteskill kit (`assets/`); page-specific styles are in `assets/site.css` and the chat assistant in `assets/site.js`.

Deployed on Vercel: every push to `main` redeploys automatically.
