# Sasha Persholja — Official Website (Next.js + Tailwind, Vercel Pro)

A professional artist site featuring music embeds, tour dates, and a press kit.

## Quick start

```bash
pnpm install   # or: npm install / yarn
pnpm dev       # http://localhost:3000
```

### Deploy to Vercel
- Push to GitHub and import in the Vercel dashboard, or run `npx vercel` locally.
- Set your project domain to `sashapersholja.com` (or your domain).

### Configure contact email
Add env vars in **Vercel → Project → Settings → Environment Variables** if you wire email sending:
- `RESEND_API_KEY`
- `CONTACT_TO`

Then implement the send in `app/api/contact/route.ts`.

### Customize
- Edit social links in `components/SocialIcons.tsx`
- Update tour dates in `data/tour.json`
- Replace YouTube/Spotify iframe URLs on the Home and Music pages
- Swap press assets in `/public/press`