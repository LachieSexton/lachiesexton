# Lachie Sexton — ServiceNow developer portfolio

A small React site built with Vite.

## Run it

You need Node.js 18 or newer (download it from nodejs.org if you don't have it).

```bash
npm install
npm run dev
```

Vite prints a local address (usually http://localhost:5173). Open it in your browser and the page
refreshes every time you save a file.

## Where things live

| What you want to change                                                   | File                                           |
| ------------------------------------------------------------------------- | ---------------------------------------------- |
| Your email, name, "What I work on", the lifecycle and "How I work" points | `src/content.js`                               |
| The "Hey, I'm Lachie" entrance                                            | `src/components/Entrance.jsx`                  |
| Headline and intro text                                                   | `src/components/Hero.jsx`                      |
| Your about story                                                          | `src/components/About.jsx`                     |
| Colours, fonts, spacing                                                   | `src/styles.css` (colours are at the very top) |

## Tips

- Add `#home` to the address (for example `http://localhost:5173/#home`) to skip the entrance
  while you're editing.
- `npm run build` creates a `dist` folder you can upload to any static host such as Netlify or
  Cloudflare Pages.
