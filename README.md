# SooKac Legal & Policies Website

Public legal and policy pages for the [SooKac](https://sookac.vercel.app) mobile app — wake-up accountability, alarms, missions, and prayer-time support.

**Live site:** [sookac.vercel.app](https://sookac.vercel.app)

## Pages

| Route | Page |
|-------|------|
| `/` | Landing — Legal & policies overview |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/data-deletion` | Data & Deletion instructions |
| `/contact` | Contact & Support |

## Tech stack

- Vite + React 18 + TypeScript
- Tailwind CSS v3
- React Router v6
- Static deployment on Vercel (SPA fallback via `vercel.json`)

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npm run build
npx vercel --prod
```

Or connect this repository to Vercel — the build command is `npm run build` and output directory is `dist`.

## App store compliance

This site satisfies common store requirements:

- Public Privacy Policy URL
- Public Terms URL
- Data deletion instructions (Google Play Data Safety, Apple privacy labels)
- Contact email visible on site

### Wire into the SooKac mobile app

Add to `src/constants/config.ts` (or equivalent):

```ts
legalUrls: {
  privacy: "https://sookac.vercel.app/privacy",
  terms: "https://sookac.vercel.app/terms",
  deletion: "https://sookac.vercel.app/data-deletion",
  contact: "https://sookac.vercel.app/contact",
}
```

Update `auth.legal` strings in the app to link to these URLs.

## Configuration

Support email: `ismailbulbul381@gmail.com` (set in `src/constants/config.ts`).

## Bundle IDs

- iOS & Android: `com.sookac.app`
- Deep link scheme: `sookac://`
