# Kiln & Clay — Project Guide

This file records the conventions and operational requirements for this repository.

## Application stack

- The site uses TanStack Start, React, TypeScript, Vite, Tailwind CSS, and Nitro.
- Use Bun for dependency and lockfile changes. Keep `package.json` and `bun.lock` in sync.
- Keep application secrets on the server. Never expose private keys through browser-prefixed environment variables or commit secret values.

## Data and contact submissions

- Supabase stores contact form submissions in the `contact_submissions` table.
- Preserve the order in `src/lib/contact.functions.ts`: validate the request, store it in Supabase, then attempt the owner notification.
- Owner notifications use the Resend email API. Configure `RESEND_API_KEY`, `CONTACT_NOTIFICATION_EMAIL`, and `CONTACT_FROM_EMAIL` in the deployment environment. The sender address must be verified with the email provider.
- If notification settings are absent or the email service is unavailable, keep the enquiry stored and log the notification failure. Do not return sensitive provider responses to the browser.
- Do not add or edit database migrations unless the task explicitly requires a schema change.

## Generated files

- `src/routeTree.gen.ts` is generated from the route files. Do not edit it by hand.
- Reusable site content and business details live in `src/lib/site.ts`.

## Images and static assets

- Production photographs are self-hosted in `public/__l5e/assets-v1/`.
- Keep the asset directory structure aligned with the image paths defined in `src/lib/images.ts`.
- The JSON files in `src/assets/` hold image metadata; do not replace working local image paths with external preview URLs.

## Runtime and deployment

- The custom server entry is `src/server.ts`; keep the TanStack Start Vite configuration pointed at that entry.
- Vercel deployment uses the standard TanStack Start and Nitro Vite plugins.
- Keep SSR error handling server-safe, and do not compress response bodies in application code because the hosting edge handles compression.
