# Vision Tech Shilpi

Responsive Next.js App Router site with TypeScript, Tailwind CSS, Prisma, and Neon PostgreSQL.

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set private values. Keep `.env` out of source control.
3. Generate the ORM client: `npm run db:generate`
4. Check the live database without changing it: `npm run db:check`
5. Apply the reviewed Prisma schema: `npm run db:push`
6. Optionally add replaceable starter service content: `npm run content:seed`
7. Start the site: `npm run dev`

The homepage and public content routes query published records on the server. Empty collections show replaceable sample cards or a clear empty state. The Neon pooler URL uses `connection_limit=1` to avoid opening a burst of Prisma connections. The database check runs `SELECT 1`, lists public table names, and exercises published service/project queries without printing connection credentials or content.

## First administrator

There is no public registration. Set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters in `.env`, then run `npm run admin:seed`. The seed hashes the password with bcrypt and refuses to overwrite an existing administrator. `ADMIN_SESSION_SECRET` must be at least 32 bytes; generate a fresh random value for each environment. Never put these values in source control or a `NEXT_PUBLIC_` variable.

Sign in at `/admin/login`. Sessions use a signed, HTTP-only, SameSite=Lax cookie with an eight-hour lifetime. Protected layouts, server actions, and the media API verify the administrator on the server.

## Content and media

Administrators can edit homepage copy, manage projects/services/products/case studies, publish or archive entries, update inquiry statuses, and manage SEO metadata. Contact submissions are validated and stored in PostgreSQL. Important administrator changes are written to `AuditLog`.

The default media provider is local storage under `public/uploads` (ignored by Git). Uploads accept JPEG, PNG, and WebP up to 5 MB, check file signatures, and create `MediaAsset` records. Local disk is suitable for development; production deployments should configure durable object storage and implement its adapter before relying on uploads across deployments.

## Checks

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run db:generate`
- `npm run db:check`

No automated test suite is configured yet. The current Neon schema was synchronized without dropping data and baselined with a versioned initial migration. Use `npm run db:status` to inspect migration state. Review future migration SQL before applying it; avoid `db:push` for production schema evolution.
