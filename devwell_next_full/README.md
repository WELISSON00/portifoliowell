DEVWELL — Portfólio Avançado (Full)
==================================

Conteúdo desta versão:
- Next.js 14 app router
- Framer Motion animations
- Responsive + scroll snap sections
- Animated Projects with 3D hover
- Navbar animated and sticky
- Theme toggle (dark/light) with animation
- Page loading animation
- Contact form posting to /api/contact (serverless route) — writes to file for demo
- Skills carousel (framer-motion)
- TS scaffold available (tsconfig.json) — conversion to full TS requires renaming files to .tsx and minor type fixes.

Deploy no Vercel:
1. Unzip, run `npm install` then `npm run dev` locally.
2. Upload ZIP to Vercel or connect repo.
3. For real email sending, configure a provider (SendGrid, Mailgun) and update `app/api/contact/route.js` with provider credentials.
