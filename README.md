# Portfolio Website (Empty.Dev)

A personal developer portfolio site built with Next.js, supporting two languages (English and Russian).

Note: this is a test, draft version of the site. It was put together mainly to try out the combination of Next.js 16, next-intl and Tailwind CSS 4, rather than to serve as a final production version. Some of the content is placeholder data, and a few components are prepared "for later" but aren't actually used yet. The author plans to fully rework the project: fill it with real content, improve the page structure, and remove the draft elements (see the "Project status and rework plans" section below for details).

## Table of Contents

- [About the project](#about-the-project)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Internationalization](#internationalization)
- [Requirements](#requirements)
- [Installation and running](#installation-and-running)
- [Building for production](#building-for-production)
- [Project status and rework plans](#project-status-and-rework-plans)
- [License](#license)

## About the project

The site is a single-page developer portfolio: the left side shows information about the author, social links, and a feed of web projects with previews; the right side shows a feed of mobile projects. The interface switches between English and Russian without reloading the page.

Technically, it's a Next.js app with localized routes (`/en`, `/ru`), built on the newer App Router and styled with Tailwind CSS 4 and shadcn/ui-style components, but built on top of the Base UI library instead of Radix.

## Features

- A bilingual interface (EN/RU) that switches with a single button and keeps the current page when the language changes (next-intl).
- Localized routing: content is served at addresses like `/en` and `/ru`, with locale detection and the default locale handled by a custom routing file, `proxy.ts`.
- An animated, interactive background (the `DotField` component): a grid of dots on a canvas that "bulges" outward and glows around the mouse cursor.
- A block of quick links to social media: X (Twitter), Telegram, Instagram, Discord, LinkedIn, Facebook, GitHub.
- Two project feeds: a list of web projects (with a preview video where one is available) and a list of mobile projects.
- A finished but not-yet-wired-up `CardSwap` component — an animated card carousel built with GSAP, prepared as groundwork for a future version.
- A basic set of UI components (currently just a `Button`) in the shadcn/ui style, but implemented on top of Base UI (`@base-ui/react`) instead of Radix UI.

## Tech stack

- Next.js 16 (App Router, localized `[locale]` segments)
- React 19
- TypeScript
- Tailwind CSS 4 and tw-animate-css
- next-intl — internationalization (languages: en, ru)
- @base-ui/react and class-variance-authority — the foundation for shadcn/ui-style UI components
- GSAP — animation (currently only used inside the unused CardSwap component)
- Phosphor Icons and simple-icons — icons
- ESLint — static code checking

## Project structure

The application code doesn't live at the repository root — it's in a nested `portfolio` folder:

```
Portfolio-Website/
├── LICENSE
├── README.md
└── portfolio/
    ├── app/
    │   └── [locale]/
    │       ├── _components/
    │       │   ├── ActionGrid.tsx      social buttons and the language switcher
    │       │   ├── MainSection.tsx     overall layout of the home page
    │       │   ├── ProfileInfo.tsx     heading, description, role
    │       │   └── ProjectFeed.tsx     web and mobile project feeds
    │       ├── favicon.ico
    │       ├── globals.css
    │       ├── layout.tsx
    │       └── page.tsx
    ├── components/
    │   ├── ui/
    │   │   └── button.tsx
    │   ├── CardSwap.tsx                GSAP card carousel (not used yet)
    │   ├── CardSwap.css
    │   ├── DotField.tsx                animated dot background
    │   └── DotField.css
    ├── i18n/
    │   ├── request.ts                  loads the translation file for the current locale
    │   └── routing.ts                  next-intl locale and navigation configuration
    ├── lib/
    │   └── utils.ts                    the cn() helper for merging Tailwind classes
    ├── messages/
    │   ├── en.json                     UI text in English
    │   └── ru.json                     UI text in Russian
    ├── public/
    │   └── videos/
    │       └── oasis.mov               preview video for one of the projects
    ├── config.ts                       list of supported locales
    ├── next.config.ts                  wires up the next-intl plugin
    ├── proxy.ts                        locale routing (the middleware equivalent)
    ├── package.json
    └── tsconfig.json
```

## Internationalization

The list of supported languages is defined in `config.ts` (`en` and `ru`, with `en` as the default). On every request, `proxy.ts` determines the correct locale and handles the `/` and `/(ru|en)/*` routes. UI text is extracted into the JSON files `messages/en.json` and `messages/ru.json` and is pulled into components via the `useTranslations` hook from next-intl. The language switch button in `ActionGrid.tsx` sends the user to the same page under a different locale, without losing the current state.

## Requirements

- Node.js 20 or newer (the project uses `@types/node` version 20, so a current Node.js LTS release is the safest choice).
- npm or Bun — the repository includes both lockfiles (`package-lock.json` and `bun.lock`), so either package manager will work.

## Installation and running

### 1. Clone the repository

```bash
git clone https://github.com/Empty-Developer/Portfolio-Website.git
cd Portfolio-Website/portfolio
```

Note that you need to move into the nested `portfolio` folder rather than staying at the repository root — the actual Next.js project, along with all its config files, lives there.

### 2. Install dependencies

With npm:

```bash
npm install
```

Or with Bun:

```bash
bun install
```

### 3. Start the development server

```bash
npm run dev
```

or

```bash
bun dev
```

Once it's running, open [http://localhost:3000](http://localhost:3000) — you'll automatically be redirected to a localized address, such as `http://localhost:3000/en`.

## Building for production

```bash
npm run build
npm run start
```

`npm run build` produces an optimized production build, and `npm run start` runs that built application. To lint the code, use:

```bash
npm run lint
```

## Project status and rework plans

The current version of the site is a working but draft prototype. This is confirmed by several details in the code itself:

- The mobile project data in `ProjectFeed.tsx` is a hardcoded placeholder array (`id`, `title`, `year`) with no descriptions, links, or previews.
- Of the three web projects, only one ("Oasis Web App") has a preview video — the other two have an empty `videoSrc` field.
- The `CardSwap.tsx` component (an animated GSAP card carousel) is fully implemented but isn't wired into the page anywhere — clearly groundwork for a future version of the interface.
- The `public` folder still contains the default icons that Next.js adds when a project is scaffolded with `create-next-app` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`), and none of them are actually used.
- The root `README.md` and the `portfolio/README.md` file are the default templates generated by `create-next-app` — they don't describe the actual project (this document replaces them).
- The site consists of a single home page: there are no separate pages with details for each project, no blog, and no contact form.
- Only a light theme is implemented, even though `globals.css` already sets up the `@custom-variant dark` CSS variable for a dark theme.

Based on this, the planned next steps for the project are:

- Fill the project feeds with real content: descriptions, links to demos and repositories, and full previews for every project.
- Decide the fate of the `CardSwap` component — either wire it into the interface or remove it if it won't be needed in the new version.
- Add separate pages or modal windows with details for each project instead of static cards.
- Remove the unused placeholder files left over from the `create-next-app` template.
- Implement dark theme switching, for which the groundwork already exists in the styles.
- Move project data out of the components and into a separate config or a CMS, so adding a new project doesn't require editing code.
- Rewrite `README.md` for the final version of the project once the rework is complete.

## License

The project is distributed under the MIT License — see the [LICENSE](./LICENSE) file.
