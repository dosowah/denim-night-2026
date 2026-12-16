# DENIM NIGHT 2026 — Website

A responsive Next.js event website for Unique Insurance Ltd's End-of-Year Celebration.

## Included
- Animated invitation opening screen
- Full-screen event hero
- Company year-in-review section (sample copy/photos to replace)
- Swipeable invitation cards
- Programme using the supplied event sequence
- White-on-denim dress-code section
- Song request form
- Moments/gallery section with replaceable sample photos
- Floating mobile navigation
- Supabase-backed song request API

## 1. Requirements
- Node.js 20.9 or newer
- npm
- Supabase account (for live song requests)
- GitHub account and Vercel account (for deployment)

## 2. Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

Without Supabase credentials the site will still render, but the song request form will show that it is not connected. Configure Supabase before publishing.

## 3. Connect Supabase
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and service-role key.
4. Add the following to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

The service-role key is server-only. Never add it to a `NEXT_PUBLIC_` variable or commit `.env.local` to GitHub.

The form saves name, department/branch, song title, artist, dedication and submission time to `song_requests`. The table has no public read policy.

## 4. Replace placeholders before launch
Search in `app/page.tsx` for `images.unsplash.com` and replace sample image URLs with approved UIL images:
- Hero: the chosen Denim Night team photograph
- Year in review: real 2026 staff/company milestones and photos
- Dress code: approved outfit inspiration
- Moments: approved event album images

Replace the sample year-in-review descriptions with confirmed company milestones. Do not publish unverified claims.

Add the actual UIL logo asset to `public/` and place it in the hero/header if desired. The current design uses a typographic wordmark placeholder so it does not redraw the official logo.

Confirm the precise venue address and add a Google Maps directions link before launch. Current copy uses “UIL Head Office” only.

Check the programme and timings against the final approved programme. Only 4:30 PM arrival and 5:00 PM opening prayer currently have confirmed times in the supplied details.

## 5. Deploy to Vercel
1. Create a GitHub repository and upload this project.
2. In Vercel, choose **Add New → Project**, then import the GitHub repository.
3. Add these Environment Variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy. Vercel detects Next.js automatically.
5. Test the public URL on mobile and desktop. Submit a test song request and confirm it appears in Supabase.
6. Share the public Vercel URL with staff and guests.

## Important
- The website is public; there is no sign-in wall.
- Song requests are private in the database and are not displayed publicly.
- The site does not collect RSVPs or guest/reservation information.
- Audio is not autoplayed. The sound control is a visual placeholder until you supply an approved music file and usage rights.
- This project is source code prepared for deployment. It has not been deployed to your Vercel account.
