# michaeldang.me

Source for **[michaeldang.me](https://michaeldang.me)**, the personal portfolio of Michael Dang (Dartmouth, Thayer School of Engineering). It collects the products I've built, my engineering projects, and what I'm reading.

## What's on the site

- **Products**: [Cheetly](https://michaeldang.me/products/cheetly), [Aisley](https://michaeldang.me/products/aisley), StudyBeer and more, each with its own page.
- **Projects**: hardware and engineering work, such as an ESP32 smart power meter, an Arduino oscilloscope and multimeter, a transistor AM radio and the Duck Car control-systems project.
- **Readings**: books and notes.
- **Contact**: how to reach me.

## Stack

- [React 19](https://react.dev) with [React Router](https://reactrouter.com)
- [Vite](https://vitejs.dev) for the dev server and build
- [Tailwind CSS](https://tailwindcss.com) and [Framer Motion](https://motion.dev) for styling and animation
- [react-pdf](https://github.com/wojtekmaj/react-pdf) to embed reports and slide decks
- Deployed on [Vercel](https://vercel.com): every push to `main` goes to production, and every pull request gets a preview

## Run it locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run lint     # ESLint
```

## Where things live

| Path | What it holds |
|---|---|
| `src/pages/` | One component per page (Home, Products, Projects, Readings, Contact) |
| `src/data/profile.js` | Name, tagline and photos used across the site |
| `src/data/products/` | One file per product page |
| `src/data/projects/` | One file per project page |
| `public/` | Images, PDFs and other static media |

`vercel.json` rewrites every path to `index.html` so direct links to a page work.
