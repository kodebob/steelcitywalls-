# steelcitywalls.com

Website for Steel City Retaining Walls LLC. Next.js 15 + Tailwind 4, built to deploy on Vercel.

## Change text, phone, towns, FAQs
Almost everything lives in **`src/lib/site.ts`**: phone, email, HIC number, services, the featured project, the towns list (each town gets its own SEO page at `/retaining-walls/<town>`), and the FAQs.

## Add a project
Each job is a folder in `public/projects/`:
1. Make a folder, e.g. `public/projects/bethel-park-patio/`.
2. Drop in the photos named `01-before.jpg`, `02-digging.jpg`, ... (they show in that order). A short `.mp4` works too.
3. Copy `project.json` from another project folder and edit the title, town, summary and specs.
Push it and the job gets its own page at `/projects/bethel-park-patio`, and shows on the Our Work page.

## Run it locally
```bash
npm install
npm run dev        # http://localhost:3000
```
Locally, quote requests print to the terminal instead of emailing.

## Go live on steelcitywalls.com
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project →** import the repo → Deploy.
3. **Project → Settings → Domains →** add `steelcitywalls.com` (and `www.steelcitywalls.com`). Follow the DNS records Vercel shows.
4. Set up lead emails (required, or the form will show an error in production):
   - Make a free account at resend.com, add and verify the domain `steelcitywalls.com`, create an API key.
   - In Vercel **Settings → Environment Variables** add:
     - `RESEND_API_KEY` = your key
     - `QUOTE_TO_EMAIL` = where leads should go (defaults to info@steelcitywalls.com)
     - `QUOTE_FROM_EMAIL` = `Steel City Website <quotes@steelcitywalls.com>`
   - Redeploy, then submit a test request from your phone.

## After launch
- Google Search Console: verify the domain, submit `https://steelcitywalls.com/sitemap.xml`.
- Google Business Profile: link the website.
- Ads/conversion tracking: count a conversion on `/thank-you`.
