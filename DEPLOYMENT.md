# SoftWorks deployment

The provisional canonical origin is `https://softworks-website-iota.vercel.app`. If the public domain changes, update `siteConfig.origin` in `src/config/site.ts`. The route metadata, robots file, and sitemap use this origin.

## Production preview

```sh
npm ci
npm run lint
npm run build
npm run start
```

For a containerized setup, build with `docker build -t softworks-website .` and run with `docker run --rm -p 3000:3000 softworks-website`.

## Optional Django integration

The portfolio renders without an API. The existing Django health helper reads `NEXT_PUBLIC_DJANGO_API_URL` if a future feature uses it. Keep private configuration and credentials in server-only environment variables.

## Public release checks

Verify the canonical URLs, sitemap, robots file, project links, responsive layout, and both themes. Use synthetic records for any public BIMS materials.
