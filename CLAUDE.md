# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands
- Dev Server: `pnpm dev`
- Build: `pnpm build`
- Start Production: `pnpm start`
- Lint: `pnpm lint`
- Install shadcn component: `pnpm dlx shadcn@latest add <component-name>`
- Initialize shadcn: `pnpm dlx shadcn@latest init`

## Architecture & Tech Stack
- **Framework**: Next.js 16 (App Router) with React 19.
- **Authentication**: Clerk (`@clerk/nextjs`). Custom sign-in/up routes in `app/sign-in` and `app/sign-up`.
- **UI Components**: shadcn/ui (Radix-based, located in `components/ui/`). Configuration in `components.json`.
- **Styling**: Tailwind CSS 4 (`app/globals.css`). Uses modern `@theme` syntax and CSS variables.
- **Middleware**: Authentication is managed via `proxy.ts` (clerkMiddleware).
- **Fonts**: Poppins (Primary) and Geist Mono (Monospace), configured in `app/layout.tsx`.

## Coding Standards
- **Components**: Always use shadcn/ui components for UI elements. Import from `@/components/ui/`.
- **Styling**: Use Tailwind 4 utility classes. Prefer CSS variables for theme-specific values.
- **TypeScript**: Path aliases use `@/` for the project root.
- **Next.js 16**: Be aware of breaking changes in this version; refer to `AGENTS.md` for specific instructions regarding Next.js internals.
- **Auth**: Always wrap Clerk-related components in `<Suspense>` when using modal modes or client-side checks to ensure compatibility with Next.js 16/React 19 streaming.
