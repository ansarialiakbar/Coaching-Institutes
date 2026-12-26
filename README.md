# Star Academy — Coaching Institute Demo Website

A mobile-first demo website for an Indian coaching institute built with Next.js, TypeScript, and Tailwind CSS. Designed to showcase a clean, trustworthy layout to potential coaching institute clients and generate admission enquiries.

> **Demo Notice:** All institute contact details, address, map location, student results, and testimonials in this repository are placeholder data. Search engine indexing is disabled by default (`isDemoMode = true`), and the enquiry form is frontend-only (nothing is actually sent).

## Programs Covered

- **Board Preparation** — Classes 9–12 (CBSE, ICSE & State Boards)
- **Government Exams** — SSC, Banking, Railway, Police & State PSC
- **Competitive Exams** — JEE, NEET, CUET & NDA

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router, static generation)
- TypeScript
- Tailwind CSS v4
- `next/image` & `next/font` (`Newsreader` + `Source Sans 3`)
- [Lucide React](https://lucide.dev/) icons

## Pages

- `/` — Home (hero with "Book a Free Demo Class", 3 category cards, results, faculty, testimonials, filterable notice board, enquiry form)
- `/courses/[category]` — Reusable static pages for `/courses/boards`, `/courses/government-exams`, and `/courses/competitive-exams`
- `/about` — Institute story, teaching philosophy, faculty, and campus facilities
- `/contact` — Address, embedded map, office timings, direct Call/WhatsApp links, and enquiry form

## Features

- Validated enquiry form (name, 10-digit Indian mobile number, class/qualification, course) with clear demo confirmation message
- Sticky **Call Now** and **WhatsApp** bar on mobile viewports
- Interactive notice board filtered by exam category
- SEO setup using Next.js Metadata API:
  - Unique title, meta description, and canonical URL per page
  - Dynamic Open Graph image (`src/app/opengraph-image.tsx`)
  - Generated `sitemap.xml` and `robots.txt`
  - `EducationalOrganization` / `LocalBusiness` JSON-LD built from the central data file (disabled in demo mode)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Scripts

```bash
npm run build   # Create production build
npm run start   # Serve production build locally
```

## Customizing for a Real Client

All institute content lives in one file: **`src/data/institute.ts`**.

Update:
- Institute name, tagline, and `siteUrl`
- Phone number, WhatsApp number, email, address, timings, and map URLs
- Courses, batch timings, results, faculty, testimonials, and notices

### Switching Off Demo Mode

Set `NEXT_PUBLIC_DEMO_MODE=false` (and `NEXT_PUBLIC_SITE_URL` to the live domain) in your Vercel environment variables—or change the default inside `src/data/institute.ts`—and redeploy.

Turning demo mode off automatically:
- Removes the top demo notice bar and demo labels
- Allows search engine indexing and updates `robots.txt` with the sitemap URL
- Enables `EducationalOrganization` / `LocalBusiness` JSON-LD structured data

> Remember to connect `src/components/EnquiryForm.tsx` to a real backend/API, email service, or CRM before going live.

## Deployment on Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), click **Add New → Project** and import the repository.
3. Keep the default Next.js build settings (`next build`).
4. Optionally add `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_DEMO_MODE` under **Environment Variables**.
5. Click **Deploy**.
