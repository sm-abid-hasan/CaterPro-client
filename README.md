# CaterPro Client

**CaterPro** is a modern catering service management platform that connects customers with professional catering businesses. Customers can explore catering packages, discover suitable menus, book catering services for their events, track booking progress, and complete online payments. Catering managers can manage their packages, handle booking requests, and monitor their business activities, while administrators oversee the entire platform.

The application is built with the Next.js App Router and Better Auth. It communicates with a separately running CaterPro Express.js API for application data, while MongoDB is used by Better Auth for authentication and user session data.

### CaterPro Live Site: [https://caterpro-client-virid.vercel.app/](https://caterpro-client-virid.vercel.app/)

## Technology Stack

### Frontend

- Next.js 15
- React 19
- JavaScript
- Tailwind CSS
- Better Auth
- Framer Motion
- Recharts
- Lucide React
- React Hot Toast

### Backend and data services

- Express.js REST API
- MongoDB
- Better Auth MongoDB adapter
- Better Auth JWT plugin
- JOSE for JWT verification
- Stripe Checkout for online payments
- Google OAuth (optional; requires Google OAuth credentials)
- Google Gemini API for AI assistance

## Features

1. **Catering Package Discovery** — Browse available catering packages, explore featured services, view package details, and discover catering options for different events.

2. **Package Search and Filtering** — Search catering packages, filter by category, sort available options, and navigate through paginated package results.

3. **Customer Authentication** — Register and sign in using email and password, or use Google sign-in when Google OAuth credentials are configured.

4. **Customer Booking Management** — Select catering packages, submit booking requests, provide event information, and view personal booking details.

5. **Booking Tracking** — Track booking progress through different stages, including confirmation, preparation, in-progress, and completion.

6. **Online Payment Integration** — Complete booking payments through Stripe Checkout and view payment status and transaction history from the customer dashboard.

7. **Customer Dashboard** — Access booking information, payment history, account statistics, notifications, and personal profile settings.

8. **Catering Manager Dashboard** — Manage catering packages, create new packages, edit existing packages, handle booking requests, update event progress, and monitor business payments.

9. **Become a Catering Partner** — Customers can submit applications to become catering managers and manage their own catering services after approval.

10. **Administrator Dashboard** — Manage customers, catering managers, catering packages, categories, booking records, transactions, manager applications, and contact messages.

11. **Profile Management** — View and update personal information and manage catering business profile details according to user roles.

12. **AI-Powered Catering Assistant** — Interact with the CaterPro Assistant for catering-related information, package recommendations, menu suggestions, and booking guidance using Google Gemini.

13. **Notifications and Customer Reviews** — Receive in-app notifications about relevant activities and submit reviews about completed catering services.

14. **Responsive User Interface** — Responsive layouts provide a consistent experience across desktop, tablet, and mobile devices.

15. **Loading and Feedback States** — Includes loading skeletons, empty states, error messages, confirmation dialogs, and toast notifications to improve the user experience.
