# Pranjal Dubey — Portfolio
A minimalist, responsive engineering portfolio with six project case studies, a project filter, light/dark themes, and a printable web resume. Content is maintained in `lib/projects.ts`.

## Development
```sh
npm ci
npm run dev
npm run typecheck
npm run build
```
Next.js produces a static export in `out/`. The project can be imported into Vercel with the Next.js preset or served on a static host. No environment variables, database, or backend are required.

Screenshots are sourced from the corresponding project repositories; research and warehouse visualizations use documented metrics. The resume page is designed to print or save to PDF and omits the personal phone number.
