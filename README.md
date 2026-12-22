<div align="center">

<img src="./.github/screenshots/logo.png" alt="CV React" height="110">

<p><strong>A bilingual CV and portfolio site you fill in from one data file.</strong><br>
React 19, TypeScript and Mantine, with light and dark themes built from a single brand colour.</p>

[![Latest version](https://img.shields.io/github/v/tag/Pekno/cv-react?label=version&style=flat-square&color=3f51b5)](https://github.com/Pekno/cv-react/tags)
[![Build & Test](https://img.shields.io/github/actions/workflow/status/Pekno/cv-react/ci.yml?branch=main&label=build%20%26%20test&style=flat-square&logo=githubactions&logoColor=white)](https://github.com/Pekno/cv-react/actions/workflows/ci.yml)
[![License: CC BY-NC 4.0](https://img.shields.io/badge/license-CC%20BY--NC%204.0-lightgrey?style=flat-square)](LICENSE.md)

[![React](https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Mantine](https://img.shields.io/badge/Mantine-7-339AF0?style=flat-square&logo=mantine&logoColor=white)](https://mantine.dev)
[![i18next](https://img.shields.io/badge/i18n-EN%20%7C%20FR-26A69A?style=flat-square&logo=i18next&logoColor=white)](https://www.i18next.com)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat-square&logo=docker&logoColor=white)](DEPLOYMENT.md#docker--github-actions-self-hosted)

[Features](#features) · [Screenshots](#screenshots) · [Quick start](#quick-start) · [Customise](#customise-your-cv) · [Deploy](#deployment) · [Developer docs](DEVELOPER.md)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/screenshots/desktop-dark.webp">
  <img src=".github/screenshots/desktop.png" alt="CV React home page with the hero, photo card and years of experience" width="100%">
</picture>

<sub>The screenshots use the bundled demo profile: Alex Morgan and every company, project and hobby are made up.</sub>

</div>

## Features

| Feature | Details |
|---|---|
| **One data file** | Everything on the page comes from `profile-data.ts` and one translation file per language. You don't need to touch the components. |
| **Two languages, two URLs** | `/en/` and `/fr/` are separate pages, each with its own title, Open Graph tags, JSON-LD and `hreflang` links. Add a language by dropping in a new locale file. |
| **Your colour everywhere** | Set one hex value. The palette, gradients, favicon and both themes are generated from it. |
| **Light and dark** | A first visit follows the system setting; the toggle remembers the choice after that. |
| **Sections you pick** | About, Skills, Education & Languages, Experiences, AI Initiatives, Projects, Project Stats and Hobbies. List only the ones you want: the build leaves the others out of the bundle. |
| **Rich text in your own words** | Company names in the summary link to the matching job. Wrap a phrase in `**…**` to give it the brand gradient. |
| **Media per language** | Project and initiative images can be a single file, a remote URL or a GIF, or a different file per language. |
| **Recruiter-friendly** | Headline wins per job, Remote / On site badges, tech pills, featured projects, and a PDF resume download per language. |
| **Motion that stays out of the way** | Scroll reveals and spotlight cards via `motion`. Elements stop sliding into place when the visitor has *reduce motion* turned on. |
| **Ships anywhere** | Netlify and Vercel configs included, or a Docker + Nginx image built by GitHub Actions from a private data repo. |

## Screenshots

<table>
  <tr>
    <td width="50%"><img src=".github/screenshots/experiences.webp" alt="Experiences timeline with headline wins and tech pills"></td>
    <td width="50%"><img src=".github/screenshots/initiatives.webp" alt="AI Initiatives cards with GitHub and npm links"></td>
  </tr>
  <tr>
    <td align="center"><sub>Experiences: headline wins first, a Remote / On site badge per job</sub></td>
    <td align="center"><sub>AI Initiatives: side projects with links and tech</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src=".github/screenshots/projects.webp" alt="Projects grid with a featured tile"></td>
    <td width="50%"><img src=".github/screenshots/skills.webp" alt="Skills section in dark mode"></td>
  </tr>
  <tr>
    <td align="center"><sub>Projects: a featured tile and status pills</sub></td>
    <td align="center"><sub>Skills, in dark mode</sub></td>
  </tr>
</table>

<div align="center">
  <img src=".github/screenshots/mobile.webp" alt="Mobile view in light mode" width="260">
  &nbsp;&nbsp;
  <img src=".github/screenshots/mobile-dark.webp" alt="Mobile view in dark mode" width="260">
  <br>
  <sub>Mobile, light and dark</sub>
</div>

## Quick start

You need **Node.js 20 or later** (CI runs on 22) and npm.

```bash
git clone https://github.com/<you>/cv-react.git   # your fork
cd cv-react
npm install
npm run dev:demo      # the demo profile, at http://localhost:5173
```

When you're ready to use your own content:

```bash
npm run setup         # copies the example data to your own files, see below
npm run dev
```

`npm run setup` copies the `*.example.ts` files to `profile-data.ts`, `en.ts` and `fr.ts`, lifts the `.gitignore` rules so your fork can commit them, and removes the template's tests, CI workflow and screenshots.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with your data |
| `npm run dev:demo` | Dev server with the demo profile |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm test` | Vitest: builds the demo, then checks the plugins and the generated pages |
| `npm run docker:up` / `docker:down` | Run the Nginx image locally |

## Customise your CV

### 1. Profile data

`src/data/profile-data.ts` holds the structure: who you are, which sections to show and their data.

```typescript
import profilePicture from "../assets/profiles/your-profile-picture.jpg";

meta: {
  name: "Your Name",
  profilePictures: [profilePicture],
  pdfResume: {
    en: "/pdf/Your-Resume-EN.pdf",   // files in public/pdf/
    fr: "/pdf/Your-Resume-FR.pdf",
  },
  theme: {
    primaryColor: "#3f51b5",         // the whole palette comes from this
  },
  socials: [
    { type: "github", url: "https://github.com/yourusername/" },
    { type: "linkedin", url: "https://www.linkedin.com/in/yourprofile/" },
  ],
},
sections: [
  {
    sectionName: "about",
    data: {
      yearsOfExperience: 5,          // optional: computed from your earliest job if omitted
    },
  },
  // …the sections you want, in the order you want them
]
```

Images go in `src/assets/` and are imported, so the build fingerprints them. Project and initiative images can also be a URL, for example a GIF from one of your repositories, which then stays up to date on its own. PDFs go in `public/pdf/` and are referenced with an absolute `/pdf/…` path.

### 2. Translations

Text lives in `src/i18n/locales/en.ts` and `fr.ts`, one key per item in your data. Tech pill names can differ per language too, with `global.techNames` (for example `"AI agents": "Agents IA"`).

```typescript
sections: {
  about: {
    jobTitle: "Software Engineer",
    jobTitleHighlight: "Full Stack",
    summary: "I build products end to end at CodeCraft Technologies, from **database schema to pixel-perfect UI**…",
    // the company name links to that job; **…** gets the brand gradient
  },
}
```

### 3. Sections

Each section has a README with its data shape, translation keys and an example.

| Section | What it shows | Docs |
|---|---|---|
| About | Hero, photo, summary, socials, PDF download | [README](src/components/sections/About/README.md) |
| Skills | Main skills, tech categories, competencies | [README](src/components/sections/Skills/README.md) |
| Education | Degrees and spoken languages | [README](src/components/sections/Education/README.md) |
| Experiences | Timeline with headline wins and tech per job | [README](src/components/sections/Experiences/README.md) |
| Initiatives | AI or side initiatives with links and media | [README](src/components/sections/Initiatives/README.md) |
| Projects | Project grid with a featured tile, status and links | [README](src/components/sections/Projects/README.md) |
| ProjectStats | A row of headline numbers | [README](src/components/sections/ProjectStats/README.md) |
| Hobbies | Interests with images | [README](src/components/sections/Hobbies/README.md) |

Need something else? [DEVELOPER.md](DEVELOPER.md#section-registration-system) shows how a new section registers itself.

## Deployment

The [deployment guide](DEPLOYMENT.md) covers both options step by step.

| Option | Good for |
|---|---|
| [Netlify or Vercel](DEPLOYMENT.md#static-hosting--netlify--vercel-recommended) | The simplest setup. Fork, run `npm run setup`, commit your data and connect the repo. |
| [Docker + GitHub Actions](DEPLOYMENT.md#docker--github-actions-self-hosted) | Self-hosting, with your personal data kept in a separate private repository. |

## Under the hood

Three Vite plugins do work at build time:

- **Used sections** reads your profile data and swaps the section glob import for explicit imports, so sections you don't list never reach the bundle.
- **SEO metadata** writes one HTML page per language with its own title, description, Open Graph tags, JSON-LD and `hreflang` links.
- **Dynamic favicon** draws the favicon set from your theme colour.

The architecture, type system and design tokens are described in [DEVELOPER.md](DEVELOPER.md).

## License

[CC BY-NC 4.0](LICENSE.md). You can use, share and adapt this project for non-commercial purposes, with attribution.
