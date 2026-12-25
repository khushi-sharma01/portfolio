# Portfolio

My personal site: a hero, the services I offer, selected work, experience and a contact form.

React 18 with Vite, Sass for styling, Framer Motion for the section animations and react-tilt for the cards. The contact form goes through EmailJS, so it works without a backend of its own.

## Sections

- Navbar and hero
- Services
- Portfolio, the selected work
- Experience
- Contact, wired to EmailJS
- A custom cursor and a parallax layer used across the page

## Running it

```bash
npm install
npm run dev
```

`npm run build` writes to `dist/`. Deployment is set up for GitHub Pages through gh-pages, so `npm run deploy` publishes it; the `homepage` field in `package.json` has to match wherever it is actually served from.

## Before deploying

The contact form needs an EmailJS service ID, template ID and public key. There is no `.env` file in the repo, so check how `Contact` supplies those before you publish.
