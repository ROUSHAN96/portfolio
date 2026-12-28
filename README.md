# Roushan Raj — Portfolio

Personal portfolio website of **Roushan Raj**, a full-stack web developer based in India.

Built with [Next.js](https://nextjs.org) (App Router, static export), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev) for animations and [Font Awesome](https://fontawesome.com) icons.

## Sections

- **Home** – introduction, contact and resume links
- **About** – background, education and tech stack
- **Services** – web development, machine learning, deep learning and AI
- **Projects** – selected work with live demos and source code
- **Contact** – message form powered by [Web3Forms](https://web3forms.com)

## Getting started

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

| Command         | Description                                   |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Start the development server (Turbopack)      |
| `npm run build` | Build a static export into the `out/` folder  |
| `npm run start` | Serve a production build                      |
| `npm run lint`  | Run ESLint                                    |

## Configuration

The contact form uses a Web3Forms access key. To use your own, set it in `.env.local`:

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
```

## Project structure

```
src/app/
├── layout.js           # Root layout, fonts, SEO metadata, background video
├── page.js             # Home page composed of the sections below
├── globals.css         # Tailwind setup and theme fonts
└── component/
    ├── Navbar.jsx
    ├── header.jsx
    ├── About.jsx
    ├── Services.jsx
    ├── Work.jsx
    ├── Contact.jsx
    ├── Footer.jsx
    └── SectionHeading.jsx
public/
├── assets/             # Images and tech-stack icons
└── vid2.mp4            # Background video
```

## Deployment

`npm run build` produces a fully static site in `out/` that can be hosted on GitHub Pages, Netlify, Vercel or any static host.
