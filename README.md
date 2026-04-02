# Apex Method Site

Deploy-ready Vite + React landing page for Apex Method.

## Quick start

1. Install dependencies:
   npm install

2. Run locally:
   npm run dev

3. Build for production:
   npm run build

4. Preview production build:
   npm run preview

## What to replace before launch

### Brand assets
- `public/favicon.svg` with your real mountain logo favicon
- Add real logos, photos, and any expedition imagery in `public/`

### Founder video
In `src/App.jsx`, find the `founder-video` section and replace the placeholder block with:
- a YouTube iframe
- a Vimeo embed
- or a self-hosted HTML5 video

### Testimonials
In `src/App.jsx`, replace the three placeholder testimonial cards with:
- real quote
- real name
- real title/company

### Form integration
The application form is wired for Formspree by default.

Replace:
`https://formspree.io/f/your-form-id`

with your real Formspree endpoint.

You can also swap this to:
- HubSpot form embed
- Typeform
- Webflow logic
- custom backend endpoint

### Contact links
Replace the placeholder booking text in the `Direct contact` card with:
- your Calendly or booking URL
- your real email address if needed

## Recommended launch stack

- Hosting: Vercel
- Forms: Formspree
- Analytics: Plausible, GA4, or Fathom
- Video: Vimeo or YouTube
- Domain: apexmethod.com or similar

## Suggested next additions

- sticky mobile CTA
- testimonial logos
- FAQ section
- analytics events on CTA clicks
- thank-you page after form submission