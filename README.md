# Employee Portal

A modern, responsive Employee Management System built with Next.js App Router, React Server Components, TypeScript, and Tailwind CSS.

## Features

- **File-System & Dynamic Routing:**
  - `/` — Home page with overview metrics and quick links
  - `/about` — Portal overview and architecture summary
  - `/employees` — Employee Directory displaying all team members
  - `/employees/[id]` — Dynamic Employee Profile page using async `params` and `<Suspense>` streaming
- **Shared Root Layout:** Persistent sticky navy navbar, `<main>{children}</main>` content slot, and footer shared across all routes.
- **Client-Side Navigation:** All internal links use `next/link` for fast transitions without full document reloads.
- **Typed Synthetic Data:** `Employee` TypeScript interface, five synthetic employee records, and `getEmployeeById` lookup helper.
- **Reusable Server Components:** `EmployeeCard` component with initials badge, department pill, and `View Profile` link.
- **Custom Not-Found Handling:** Invalid employee IDs trigger `notFound()` and render a custom `app/employees/not-found.tsx` screen with a directory return link.
- **Modern Navy & Slate UI:** Built with Tailwind CSS v4, `Geist` typography, soft shadows, rounded cards, and subtle hover transitions.

## Tech Stack

- **Next.js:** `16.5.3` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **React:** `19.3.1`
- **TypeScript:** `^5`
- **Tailwind CSS:** `4.3.3` (`@tailwindcss/turbopack`)
- **ESLint:** `^10` (`eslint-config-next`)

## Project Structure

```text
employee-portal/
├── app/
│   ├── about/
│   │   └── page.tsx           # About page (/about)
│   ├── employees/
│   │   ├── [id]/
│   │   │   └── page.tsx       # Dynamic employee profile (/employees/[id])
│   │   ├── not-found.tsx      # Custom 404 for invalid employee IDs
│   │   └── page.tsx           # Employee Directory (/employees)
│   ├── globals.css            # Tailwind CSS v4 import and font tokens
│   ├── layout.tsx             # Shared root layout (navbar, children, footer)
│   └── page.tsx               # Home page (/)
├── components/
│   └── EmployeeCard.tsx       # Reusable employee summary card
├── data/
│   └── employees.ts           # Employee interface, 5 records, lookup helper
├── next.config.ts
├── package.json
├── tsconfig.json
├── README.md
└── AI-LOG.md
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Checks

Run TypeScript type-checking, ESLint, and the production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Start the production server after building:

```bash
npm run start
```
## Screenshots

- **Dashboard:** `screenshots/desktop_view.png`
- **Mobile View:** `screenshots/mobile_view.png`
- **Live Demo:** https://smart-task-manager-two-sigma.vercel.app/
- **GitHub Repository:** https://github.com/soumyams1219/employee-portal

## Key App Router Concepts Demonstrated

- **Folder-to-URL Mapping:** Folders inside `app/` define URL segments, and `page.tsx` makes a route publicly accessible.
- **Root Layout & `children`:** `app/layout.tsx` wraps every page with the shared header and footer, rendering the active route inside `{children}`.
- **Next.js 16 Async `params` with `<Suspense>`:** In `app/employees/[id]/page.tsx`, `params` (`Promise<{ id: string }>`) is passed into an `async` child Server Component (`EmployeeProfile`) inside `<Suspense>` so the static App Shell prefetches cleanly under `cacheComponents` and `partialPrefetching`.
- **404 Handling:** Invalid IDs call `notFound()` from `next/navigation` to render `app/employees/not-found.tsx`.
