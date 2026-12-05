# FairResolve

FairResolve helps people in disputes understand possible routes to a fair settlement and submit pilot enquiries.

## Development

Requirements: Bun and Node.js.

```sh
bun install
bun run dev
```

## Commands

```sh
bun run build
bun run preview
bun run lint
bun run test
```

## Environment

Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and the matching `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` values for your Supabase project. Server-only operations may also require `SUPABASE_SERVICE_ROLE_KEY`. Database migrations use `DATABASE_URL`.

Keep credentials in a local `.env` file and out of version control.

## Stack

- TanStack Start and TanStack Router
- React and TypeScript
- Tailwind CSS
- Supabase
- Drizzle ORM

# fairresolve
