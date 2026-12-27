# AI Guruji

A Next.js interface for asking questions and exploring explanations, writing help, and planning tools.

## Preview

[![AI Guruji landing page with the question interface and introductory text](screenshots/preview.jpg)](screenshots/preview.jpg)

The local preview renders the landing page components with simulated signed-out authentication. It does not connect to an AI provider or a live user account.

## Project layout

- `app/page.tsx` assembles the landing page.
- `components/` contains the navigation, illustrations, and chat interface.
- `app/dashboard/` contains the dashboard pages.

For development, install dependencies with Bun and run `bun run dev`. Set up a development Clerk application before testing sign-in. Keep server credentials outside the repository.
