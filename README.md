# Minimal Dark Portfolio

A clean, static personal website template for:

- Photography
- Videography
- Mission trip highlights
- Coding projects

## Files

- `index.html` - page content and sections
- `styles.css` - dark theme styling and responsive layout

## Quick Customize

1. Open `index.html`
2. Replace:
   - `Your Name`
   - `you@example.com`
   - section card titles/descriptions with your real projects
3. Add your real media links (YouTube/Vimeo/gallery links) inside the relevant cards or sections.

## Run Locally

From this folder:

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

## Publish (Static Hosting)

This site is plain HTML/CSS, so you can host it on:

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages

## Use Your Wix Domain

If your domain was purchased through Wix, you can still point it to another host:

1. Deploy this site to a host (for example Netlify/Vercel).
2. In that host's dashboard, add your custom domain.
3. Copy the DNS records they provide (usually `A`, `CNAME`, or both).
4. In Wix domain/DNS settings, update your DNS records to match.
5. Wait for DNS propagation.

After propagation, your Wix-purchased domain will load this portfolio site.
