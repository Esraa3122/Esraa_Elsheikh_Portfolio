# Esraa Mosad · Flutter Developer

[![Esraa Mosad portfolio](public/portfolio.png)](https://esraa-elsheikh-portfolio.vercel.app)

[Portfolio](https://esraa-elsheikh-portfolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/israa-al-sheikh-90baba231/) · [Resume](public/CV.pdf)

Select a project to explore its screens inside a phone, read about the work and open the source, release or demo. The gallery supports swiping, keyboard navigation, a larger screen view and reduced motion. Theme preferences stay on the device.

## Project gallery

| App | Focus |
| --- | --- |
| [Circuit](https://github.com/Esraa3122/e_commerce_elect_Task9_Nti) | Product discovery, favorites, cart and simulated checkout |
| [E-Chat](https://github.com/Esraa3122/chat_app) | Messages, voice notes, community and marketplace |
| [Bookly](https://github.com/Esraa3122/Bookly-App) | Book discovery, library and offline reading |
| [Breeze](https://github.com/Esraa3122/Weather_App) | Local conditions and bilingual forecasts |
| [Sakina](https://github.com/Esraa3122/Sakina_Task12_Nti) | Arabic Quran reader and prayer times |
| [Topamine](https://github.com/Esraa3122/topamine) | Student and teacher learning platform |
| [Life Drop](https://github.com/Esraa3122/life_drop) | Blood donor registration and search |

The galleries are screen tours. The first five use screenshots from the app repositories. Topamine and Life Drop use illustrative Flutter renders created with the projects’ artwork and layouts.

## Run locally

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run typecheck`, `npm run lint` and `npm run build` before deployment. The production site is in `dist/`. Use `npm run preview` to review it locally.

## Updating the site
- The header switches between English and Arabic and saves the language in browser storage. Edit interface text in [copy.ts](src/data/copy.ts) and add both translations for project descriptions and screen captions in [projects.ts](src/data/projects.ts).

- Add images under `public/apps/<id>/` and list them with accessible captions in [projects.ts](src/data/projects.ts). The first two screens appear on the card.
- Replace [CV.pdf](public/CV.pdf) to update the resume. Update the contact links in [Socials.tsx](src/components/Socials.tsx) and [ContactSection.tsx](src/components/ContactSection.tsx). The form submits directly to Formspree.
- The share card and custom tab icon are in `public/`. Update the absolute preview URLs in [index.html](index.html) if the production domain changes.
- React, TypeScript, Vite, Framer Motion and Radix Dialog power the interface. The fonts and app screenshots are served locally.
