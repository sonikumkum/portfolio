# Kumkum Soni — Developer Portfolio

A responsive Next.js portfolio populated from the resume in `public/resume.pdf`.

## Run locally

```bash
npm install
npm run dev
```

## Contact form

The contact form uses Web3Forms. Copy `.env.example` to `.env.local` and add a
Web3Forms access key as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Without a key, the
form reports that it is not configured and directs visitors to the email link.

## Build for Vercel

```bash
npm run build
```

Vercel detects the Next.js app automatically. Add the same contact-form
environment variable in the Vercel project settings to enable submissions.
