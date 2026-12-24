# Kiln & Clay

A responsive website for **Kiln & Clay**, a pottery studio concept based in Pune. The site introduces the studio, presents its pottery services, shares its story, and gives visitors a simple way to send enquiries.

**Live website:** https://kiln-and-clay-heyo72899191-7508s-projects.vercel.app  
**Repository:** https://github.com/Mrunal-dev05/Kiln-Clay

## Overview

Kiln & Clay is designed around a warm, editorial visual identity inspired by handmade ceramics, natural materials, and the slow process of making pottery.

The website includes:

- **Home** — studio introduction, pottery-making process, featured services, and enquiry calls to action.
- **Services** — pottery classes, custom stoneware tableware, and group workshops, with pricing information and FAQs.
- **About** — the studio story, working principles, and team profiles.
- **Contact** — an enquiry form with input validation, service selection, and submission feedback.
- **Responsive layout** — navigation and page layouts designed for mobile, tablet, and desktop screens.
- **Search and social metadata** — page titles, descriptions, Open Graph metadata, and a site favicon.

## Technology

| Area | Tools |
| --- | --- |
| Language | TypeScript |
| UI | React 19 |
| Routing and application framework | TanStack Start, TanStack Router |
| Styling | Tailwind CSS 4 |
| UI primitives | Radix UI, shadcn-style components |
| Icons | Lucide React |
| Server state | TanStack Query |
| Form validation | Zod, React Hook Form |
| Backend integration | Supabase |
| Database tooling | Drizzle ORM |
| Testing | Vitest, Testing Library |
| Package manager | Bun |

## Project structure

The application is located in `kiln-and-clay/`.

```text
Kiln-Clay/
├── README.md
└── kiln-and-clay/
    ├── public/                 # Static assets and favicon
    ├── src/
    │   ├── components/         # Shared site and UI components
    │   ├── integrations/       # External service integrations
    │   ├── lib/                # Site content, validation and server functions
    │   ├── routes/             # Home, About, Services and Contact pages
    │   ├── styles.css          # Global styles and design tokens
    │   ├── router.tsx
    │   └── server.ts
    ├── supabase/               # Backend configuration and migrations
    ├── drizzle/                # Database schema/migrations
    ├── package.json
    └── vite.config.ts
```

## Run locally

### Prerequisites

- [Bun](https://bun.sh/) (recommended package manager)
- Node.js compatible with the project dependencies
- Supabase project credentials for backend-dependent features

### Setup

```bash
git clone https://github.com/Mrunal-dev05/Kiln-Clay.git
cd Kiln-Clay/kiln-and-clay
bun install
bun run dev
```

Open the local URL printed by the development server.

### Available scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Run ESLint |
| `bun run test` | Run the test suite |
| `bun run test:watch` | Run tests in watch mode |

## Backend configuration

The contact workflow validates submissions on the server and stores accepted enquiries in the Supabase `contact_submissions` table before attempting owner notification.

Configure the required Supabase and notification-provider environment variables in your local environment and in the deployment platform. Keep credentials out of source control; use a local, ignored environment file for development and the hosting provider's environment-variable settings for deployment.

The business address, phone number, email address, opening hours, service descriptions, and displayed prices are maintained in `src/lib/site.ts`. Review and replace the current demonstration content with verified business information before using the site for real customer enquiries.

## Customization

- **Business details and services:** `src/lib/site.ts`
- **Image references:** `src/lib/images.ts` and `src/assets/`
- **Page content:** `src/routes/`
- **Shared navigation and footer:** `src/components/`
- **Global theme and layout:** `src/styles.css`

## Deployment

The application is configured as a TanStack Start project. Set the deployment root directory to `kiln-and-clay`, use the package manager and build command above, and configure the backend environment variables in the hosting dashboard before enabling production traffic.

## Status

This repository contains the website application and its supporting configuration. Backend integrations and all enquiry flows should be tested with the target environment variables and database before production use.
