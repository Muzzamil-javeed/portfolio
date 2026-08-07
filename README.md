# Muzzamil Javeed — Portfolio

Personal portfolio inspired by a modern dark Next.js developer site, customized with Muzzamil Javeed's CV content.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- Framer Motion + GSAP
- Lenis smooth scroll

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content updates

All personal content lives in one place:

- `src/data/portfolio.js`

Update name, roles, experience, skills, projects, achievements, and contact links there.

## Optional setup

1. **Resume button**  
   Set `resumeUrl` in `src/data/portfolio.js` (Drive link) or add `/public/resume.pdf`.

2. **Contact form (Web3Forms)**  
   Create a free key at [web3forms.com](https://web3forms.com), then add:

   ```bash
   NEXT_PUBLIC_WEB3FORMS_KEY=your-key
   ```

   Without a key, the form falls back to `mailto:`.

3. **Profile photo**  
   Drop an image in `/public` and wire it into `src/components/Hero.jsx` if you want a photo instead of the MJ avatar.

## Deploy

Deploy to Vercel (recommended) or any Node host:

```bash
npm run build
npm start
```
