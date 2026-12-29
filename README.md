# CaterPro - Client

Next.js 15 (App Router) front end for **CaterPro**. Customers explore fixed-price catering packages, book events and
pay after the service. Catering managers and admins have their own dashboards.

- **Live URL:** https://your-client.vercel.app  *(replace after deployment)*
- **Server repository:** add your server repo link here

## Key features
- Responsive navbar and footer, "menu card" visual identity (pine green + turmeric), Framer Motion animations
- Home page with dynamic featured packages, categories and testimonials
- Packages page with search, category and price filters, sorting and pagination (done by the backend)
- Package details with every menu item, booking request form with live estimate
- BetterAuth (email/password + Google), JWT for API calls, role based dashboards
- Dashboards with Recharts charts, tables, confirmation dialogs and a notification bell
- Stripe payment after event completion and the AI chat assistant

## Folder structure
```
src/
  app/          pages: public, (auth), dashboard/customer|manager|admin, api/auth
  components/   common, layout, home, packages, dashboard, forms, charts, auth
  lib/          auth.js (server), auth-client.js, api.js (JWT fetch helper), useApi.js, utils, nav, constants
  middleware.js sends visitors without a session cookie to /login for private pages
```

## Setup
```bash
cp .env.example .env.local
npm install
npm run dev
```
All variables are explained in `.env.example`. Never commit `.env.local`.

## npm packages used
next, react, react-dom, better-auth, mongodb, framer-motion, lucide-react, react-hot-toast, recharts, tailwindcss, postcss, autoprefixer
