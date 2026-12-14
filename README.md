# Mohammad Gadi – Portfolio Website (Release 1)

Release 1 implementation of the **Mohammad Gadi Portfolio Website** roadmap defined in [Project_Timeline.md](./Project_Timeline.md).

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Database & ORM:** Prisma ORM with SQLite (`dev.db` for local development; ready for PostgreSQL in production)
- **Validation:** Zod
- **Icons:** Lucide React

## Project Structure

```text
├── prisma/
│   ├── schema.prisma          # Database models (Profile, Education, Skill, Project, Experience, Service, Testimonial, ContactInquiry)
│   └── seed.ts                # Initial seed data following verified-content rules
├── public/
│   └── cv/README.md           # Drop Mohammad_Gadi_CV.pdf here for PDF CV downloads
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts   # POST contact form inquiry -> SQLite/PostgreSQL
│   │   │   ├── cv/route.ts        # GET downloadable CV (PDF if present, else generated TXT)
│   │   │   └── health/route.ts    # GET database health check
│   │   ├── globals.css
│   │   ├── layout.tsx         # Root layout & SEO/OpenGraph metadata
│   │   ├── page.tsx           # Portfolio homepage
│   │   ├── robots.ts          # /robots.txt
│   │   └── sitemap.ts         # /sitemap.xml
│   ├── components/            # Reusable UI sections & navigation
│   └── lib/
│       ├── portfolio-data.ts  # Server-side Prisma data loader with safe fallback
│       ├── prisma.ts          # PrismaClient singleton
│       └── validation.ts      # Zod schema for contact inquiries
├── .env.example
├── next.config.ts             # Security headers configuration
├── package.json
└── tailwind.config.ts
```

## Step-by-Step Setup Guide

1. **Install Node.js LTS (v20 or v22)** if it is not installed yet, then verify:
   ```bash
   node -v
   npm -v
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create local environment file** (already created as `.env` from `.env.example`; update URLs and email as needed):
   ```bash
   cp .env.example .env
   ```

4. **Generate Prisma client, run database migration, and seed initial data:**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

6. **Verify TypeScript, linting, and production build:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Pre-Launch Content Checklist

- Update `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, and `NEXT_PUBLIC_CONTACT_EMAIL` in `.env` and `prisma/seed.ts`.
- Replace any draft template items in `prisma/seed.ts` with verified projects (`ACADEMIC`, `PERSONAL`, `FREELANCE`, `COMMERCIAL`) and re-run `npx prisma db seed`.
- Add your formatted PDF resume to `public/cv/Mohammad_Gadi_CV.pdf`.
- For production hosting (e.g., Vercel + Neon/Supabase PostgreSQL), update `provider = "postgresql"` in `prisma/schema.prisma`, set `DATABASE_URL` and `NEXT_PUBLIC_SITE_URL`, and deploy over HTTPS.
