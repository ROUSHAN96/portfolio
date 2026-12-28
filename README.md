# Roushan Raj — Portfolio

Personal portfolio website of **Roushan Raj**, a full-stack web developer based in India.

Built with [Next.js](https://nextjs.org) (App Router, static export), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev) for animations and [Lucide](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons/) icons.

## Features

- Light and dark themes (follows the system setting, remembers the visitor's choice)
- Fully responsive layout from phones to wide desktops
- Navbar that highlights the current section, reading-progress bar and back-to-top button
- Project gallery with category filters
- Accessible: keyboard focus styles, skip link, labelled controls, and reduced-motion support
- Contact form powered by [Web3Forms](https://web3forms.com)

## Sections

Home · About · Experience & Education · Achievements · Skills · Projects · Services · Contact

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
src/
├── data/portfolio.js        # ALL site content: profile, experience, projects, skills…
└── app/
    ├── layout.js            # Root layout, fonts, SEO metadata, theme bootstrapping
    ├── page.js              # Home page composed of the sections
    ├── globals.css          # Design tokens (light/dark), Tailwind theme, utilities
    └── component/
        ├── ui.jsx           # Shared Section, SectionHeading, Reveal, Tag, ButtonLink
        ├── Navbar.jsx, ThemeToggle.jsx, MotionProvider.jsx
        └── header.jsx, About.jsx, Experience.jsx, Skills.jsx,
            Work.jsx, Services.jsx, Contact.jsx, Footer.jsx
public/assets/               # Profile photo and project images
```

## Deployment

`npm run build` produces a fully static site in `out/` that can be hosted on GitHub Pages, Netlify, Vercel or any static host.

## Updating content

Edit `src/data/portfolio.js`; no markup changes are needed:

- `PROFILE`: name, tagline, CGPA, resume link, email, location
- `TIMELINE` / `ACHIEVEMENTS`: experience, education and achievements
- `SKILL_GROUPS`: skills by category
- `PROJECTS`: projects (add `image` for a screenshot cover, `source` for a GitHub link, `featured: true` to badge it)
