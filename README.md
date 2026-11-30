# SoftWorks

Gemi G. Irong’s developer portfolio for business systems and workflow applications. The homepage includes a project catalog, demonstrations, development workflow, skills, and hiring contact. The secondary overview is at `/ecosystem`.

## Local preview

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Next.js prints the active port if it uses a different one.

## Verification

```sh
npm run lint
npm run build
npm run start
```

Project content and public links live in `src/config/home-data.ts`. Check public links before updating availability labels. The Barangay Information Management System runs locally. Use synthetic resident and household records for public demo assets.

The portfolio requires no backend or environment variables. See [DEPLOYMENT.md](DEPLOYMENT.md) for production configuration and optional Django integration.
