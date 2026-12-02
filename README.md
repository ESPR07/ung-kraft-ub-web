# UngKraft UB

**Små jobber. Store muligheter.**

UngKraft UB is a small-jobs marketplace for young people. People who need help (gardening, tyre changes, snow clearing, carrying, errands) post a job, helpers send bids, and the poster picks one. This repo is a rebuild of the original landing page as a Vite + React + TypeScript project with full control over the source.

> **Demo status:** there is no backend. Jobs and bids are stored in the visitor's browser (`localStorage`), so everything works offline and nothing is shared between devices. See [Data and persistence](#data-and-persistence).

The interface is in Norwegian (bokmål).

## Features

- Responsive landing page: hero, services, how it works, jobs, audience, FAQ and a closing call to action
- Post a job through a modal (title, timing, job type, area, description, budget, bid deadline)
- Job cards with area, budget and deadline
- Filter jobs by time category (Akutthjelp, Snarest, Planlagt, Fast) and by job type, with a reset when nothing matches
- Place bids on a job; each card shows the bid count, the lowest bid and an expandable list of bids
- "Add to home screen" instructions modal
- Accessible basics: keyboard focus styles, Escape closes modals, native `<details>` for the FAQ, reduced-motion support

## Tech stack

- [Vite](https://vite.dev/)
- [React](https://react.dev/) with TypeScript
- CSS Modules (no CSS framework, no runtime dependencies beyond React)

## Getting started

Requirements: a current Node.js LTS release.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

### Static assets

Two images are referenced by absolute path and must exist in `public/`:

```
public/
  logo.png
  icons/icon-192.png
```

## Project structure

```
src/
  index.css            Global tokens (:root) and reset
  main.tsx             Entry point
  App.tsx              Page composition and modal state

  components/
    index.ts           Top-level barrel
    ui/                Reusable building blocks
      Button, Logo, Container, Section (+ SectionHeader),
      Eyebrow, Chip, Accordion, Modal, Field, Notice
    layout/            Header, Footer
    sections/          Page sections
      InstallBanner, InstallModal, Hero, Services, Steps,
      Jobs (+ JobCard), Audience, Faq, FinalCta
    modals/            Modals opened from the page
      PostJobModal, BidModal

  data/                Static copy and seed jobs
  hooks/               useJobs, useBids
  types/               Job and Bid types
  utils/               cx() class helper, localStorage helpers
```

### Conventions

- **One component per folder.** Each folder has `Name.tsx`, `Name.module.css` and an `index.ts` barrel, so imports stay short: `import { Button } from '../../ui'`.
- **Barrels at every level.** `ui/index.ts`, `sections/index.ts` and so on re-export their children, and `components/index.ts` re-exports everything.
- **Design tokens live in `src/index.css`.** Colours, type scale, spacing, radii, layout widths and motion are CSS custom properties on `:root`. Module files read from these variables instead of defining their own values. To retheme the site, start there.
- **Copy lives in `src/data/`.** Services, steps, FAQ entries and time categories are plain data, so text changes don't touch component code.
- **Components stay presentational.** State lives in `App.tsx` and the hooks; sections and modals receive data and callbacks through props.

## Data and persistence

Jobs and bids are saved with `localStorage` through two hooks:

| Hook | Storage key | Notes |
| --- | --- | --- |
| `useJobs` | `ungkraft:jobs` | Starts with three seed jobs from `src/data/jobs.ts` |
| `useBids` | `ungkraft:bids` | Starts empty; each bid references a job by `jobId` |

To reset the demo, open DevTools → Application → Local Storage and delete these keys. The seed jobs come back on the next load.

Because storage is per browser, a job posted on one device won't appear on another. To share data between users, replace the contents of `useJobs.ts` and `useBids.ts` with calls to a real backend (for example Supabase or Firebase). The components only depend on the hooks' return values, so nothing else should need to change.

## Not built yet

- "Mine jobber og bud" (the buttons exist but don't open anything)
- Accepting a bid and closing a job
- Separating jobs by owner
- Enforcing the bid deadline
- A real backend, accounts and payments (the site deliberately doesn't handle payments)

## Notes

- Jobs and bids are visible to anyone using the same browser profile. Don't treat the demo as private.
- The FAQ tells users not to share private addresses or phone numbers in public job text. Keep that guidance if you build the real service.
