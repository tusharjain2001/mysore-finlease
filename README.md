# Mysore Finlease – landing page

React 19 + Vite + Tailwind CSS v4.

## Run

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp, email, address, hours, Google Maps embed | `src/config/site.js` |
| All page text (loans, why us, process, FAQs, disclaimer) | `src/data/content.js` |
| Brand colours, fonts, shadows, animations | `src/index.css` (`@theme` block) |
| SEO title, description, social preview image | `index.html` |
| Favicon, social image, robots.txt, sitemap.xml | `public/` |
| Logo & logo mark | `src/assets/` |

There is no backend. Visitors reach the client by call, WhatsApp or email; each loan card's "Enquire on
WhatsApp" link opens a chat with a message about that loan already typed.

The Google Map shows up automatically once `mapEmbedUrl` is filled in (Google Maps → Share → Embed a map → copy
only the `src` URL).

## Deploy

Any static host works. On Netlify, Vercel or Cloudflare Pages use build command `npm run build` and output
directory `dist`, then connect the domain `www.mysorefinlease.com`.
