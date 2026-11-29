# Atheo — Job Application Tracker & AI Cover Letter Studio

**Atheo** is a personal job search workspace built with **Next.js 16**, **Tailwind CSS v4**, **Supabase**, and **Gemini AI**. It centralizes off-campus job application tracking, resume/CV version management, and template-locked AI cover letter PDF generation in a clean, responsive dark UI.

---

## Features

- **Job Tracker**:
  - Track applications submitted **Today**, **This Week**, **This Month**, and **All-Time**.
  - Filter by status (`All`, `Active`, `Favorites`, `Applied`, `Screening`, `Interview`, `Offer`, `Rejected`), search by company, sort by date, and bulk-select rows.
  - Direct clickable **Company Page** links so you never lose off-campus career portal URLs.
  - **Log Application** modal with Company Name, Career URL, Status, Job Type, Date Applied picker, and Job Description.
- **Weekly Activity**:
  - Filter applications by **Past 7 Days**, **Past 30 Days**, or any **Custom Date Range** (`Start Date` to `End Date`).
  - View **Applications in Range** and **Daily Average** metrics.
- **Resume & CV Vault**:
  - Upload your own resume/CV PDFs, preview them inline, and download them anytime.
  - Attach a specific resume version to each company application so you always know which resume you sent.
- **AI Cover Letter Studio**:
  - Preserves your exact 1-page cover letter template layout (top accent bar, header, contact block, date picker, recipient block, salutation, 3–4 paragraphs, 3 quantified bullet points, and sign-off).
  - Powered by **Gemini 2.5 Flash** (`/api/generate-cover-letter`) to tailor the letter directly to the role and responsibilities in the pasted Job Description (with a local template fallback if no API key is configured).
  - Inline `contentEditable` preview, **Copy**, **Save**, **Print**, and **Download PDF** export.
- **Profile & Cloud Sync**:
  - Instagram-style **Profile View** displaying your skills, achievements, GitHub, LinkedIn, and Portfolio links, plus a separate **Edit Profile** modal.
  - **Supabase Auth** (Email Sign Up / Sign In / Sign Out) and **PostgreSQL Cloud Sync** (`user_workspace` table with Row Level Security) so your data syncs across desktop, tablet, and mobile.
- **Responsive Design**:
  - Slide-over mobile navigation drawer and adaptive scaling for phones, iPads, and desktops.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`), Lucide Icons
- **Auth & Database**: Supabase (`@supabase/supabase-js`)
- **AI**: Google Gemini API (`gemini-2.5-flash`)
- **PDF Export**: `jspdf` & `html2canvas`
- **Deployment**: Vercel

---

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/Hitesh-09/atheo.git
cd atheo
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
GEMINI_API_KEY=your_google_ai_studio_gemini_api_key
```

### 3. Supabase Database Setup

Run the following SQL in your **Supabase Dashboard → SQL Editor** to enable cross-device cloud sync:

```sql
create table if not exists user_workspace (
  user_id uuid primary key references auth.users(id) on delete cascade,
  applications jsonb default '[]'::jsonb,
  resumes jsonb default '[]'::jsonb,
  cover_letters jsonb default '[]'::jsonb,
  profile jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table user_workspace enable row level security;

create policy "Users manage own workspace"
  on user_workspace for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment on Vercel

1. Import **`Hitesh-09/atheo`** at [vercel.com/new](https://vercel.com/new).
2. Add `NEXT_PUBLIC_SUPABASE_URL` (**Config**), `NEXT_PUBLIC_SUPABASE_ANON_KEY` (**Config**), and `GEMINI_API_KEY` (**Secret**) under **Environment Variables**.
3. Deploy and add your live `.vercel.app` URL under **Supabase → Authentication → URL Configuration**.
