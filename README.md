# personal-website

Next.js (App Router), React, TypeScript and Tailwind CSS. Pages are prerendered
as static HTML. The contact form is a Server Action, so there is no separate
backend to run.

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm start       # serve the production build
```

## Where things are

- `src/lib/site.ts`: your name, site description and header links
- `src/app/<section>/page.tsx`: content for each page
- `src/app/contact/`: contact form and its Server Action
- `src/lib/email.ts`: email delivery through Resend
- `src/app/globals.css`: colors and base styles
- `src/app/favicon.ico`: still the Next.js default

## Contact form

Copy `.env.example` to `.env.local` and fill it in. Without those values,
`npm run dev` prints messages to the terminal instead of emailing them, and a
production build shows the visitor an error.

## Deploying

Needs a host that runs Next.js on a server, such as Vercel, Netlify or any
Node.js server. A static file host such as GitHub Pages can't run the form.
