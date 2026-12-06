# Tricia Swenk — Personal Website & Portfolio

My personal website for hiring managers and recruiters hiring for customer experience, technical support and customer-facing roles. It's a single, mobile-friendly page with an intro, About, What I Bring, Experience, Projects and Contact sections, plus a downloadable resume.

Built with [Next.js](https://nextjs.org) and hosted on [Vercel](https://vercel.com). No database.

## Where things live

| What you want to change      | File                                   |
| ---------------------------- | -------------------------------------- |
| Any text on the site         | `content.ts`                           |
| Add a project card           | `content.ts` → the `projects` list     |
| Photos                       | `public/images/` (see the README there)|
| Resume download              | `public/Tricia-Swenk-Resume.pdf`       |
| Colors, spacing, fonts       | `app/globals.css`                      |
| Link preview image           | `app/opengraph-image.tsx`              |

## Photos

Upload these to `public/images/` and the "TS" placeholders are replaced automatically:

- `headshot.jpg` — main photo at the top (square works best)
- `about-1.jpg` — About section photo (optional)
- `about-2.jpg` — second About photo (optional)

## Running it on your own computer (optional)

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
