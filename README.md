[README_Frontend.md](https://github.com/user-attachments/files/37011460/README_Frontend.md)
# 🩸 Blood Bond — Frontend

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Better_Auth-Authentication-111827" alt="Better Auth" />
  <img src="https://img.shields.io/badge/Stripe-Payments-635bff?logo=stripe" alt="Stripe" />
</p>

<p align="center"><strong>Connect donors. Coordinate blood requests. Help save lives.</strong></p>

<p align="center">
  <a href="https://blood-bond-gamma.vercel.app">🌐 Live Application</a> ·
  <a href="https://github.com/fuyad254/Blood_Bond_Server">⚙️ Backend Repository</a>
</p>

## ✨ Overview

**Blood Bond** is a blood donation coordination platform that helps people discover blood donation opportunities and manage donation requests. The application provides a public-facing website and a role-aware dashboard for **Donors**, **Volunteers**, and **Admins**.

The frontend is built with the Next.js App Router and communicates with a dedicated Express API.

## 🚀 Key Features

- **Authentication:** Email/password registration and login using Better Auth.
- **Donor profiles:** User profile details include avatar, blood group, district, and upazila.
- **Donation requests:** Browse pending requests, view request details, create requests, and manage donation request status.
- **Donor dashboard:** Review recent requests and manage personal donation requests.
- **Admin dashboard:** User management, role/status updates, donation request management, and dashboard statistics.
- **Volunteer dashboard:** View donation requests and perform permitted status management.
- **Funding:** Stripe Checkout integration for community contributions.
- **Donation education:** Information about blood groups, compatibility, eligibility, preparation, and common myths.
- **AI chatbot:** Chat interface connected to the backend blood-donation assistant.
- **Responsive UI:** Layouts designed for desktop, tablet, and mobile screens.

## 🧰 Tech Stack & Packages

| Technology / Package | Purpose |
|---|---|
| Next.js 16 (App Router) | React framework, routing, and server-side features |
| React 19 | UI library |
| TypeScript | Type-safe application code |
| Tailwind CSS 4 | Styling and responsive layouts |
| Better Auth | Email/password authentication and MongoDB adapter |
| MongoDB | Authentication data storage |
| Stripe / `@stripe/stripe-js` | Payment checkout integration |
| Framer Motion | UI animations |
| Radix UI | Accessible UI primitives |
| shadcn | UI component tooling |
| Lucide React | Icons |
| React Hot Toast | Toast notifications |
| React Markdown | Markdown content rendering |
| remark-gfm | GitHub Flavored Markdown support |
| class-variance-authority | Component variant styling |
| `cn`, `tw-animate-css` | Styling utilities and animations |

## 🔗 Project Links

- **Live application:** https://blood-bond-gamma.vercel.app
- **Frontend repository:** https://github.com/fuyad254/Blood_Bond
- **Backend repository:** https://github.com/fuyad254/Blood_Bond_Server

## ⚙️ Getting Started

### Prerequisites

- Node.js (current LTS version recommended)
- npm
- MongoDB database
- Blood Bond backend API running locally or deployed
- Stripe account for payment functionality

### 1. Clone the repository

```bash
git clone https://github.com/fuyad254/Blood_Bond.git
cd Blood_Bond
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# MongoDB connection used by Better Auth
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>

# Express backend base URL
BACKEND_URL=http://localhost:5000

# Frontend application origin
BETTER_AUTH_URL=http://localhost:3000

# Better Auth secret — use a long, random secret
BETTER_AUTH_SECRET=<your-better-auth-secret>

# Stripe secret key (server-side only)
STRIPE_SECRET_KEY=<your-stripe-secret-key>
```

> Keep real credentials out of Git. Never expose secret keys with the `NEXT_PUBLIC_` prefix. Add the same variables to your deployment provider's environment configuration.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Build for production

```bash
npm run build
npm run start
```

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## 🗂️ Project Structure

The main application code is organized under `src/`:

```text
src/
├── api/          # Server actions and backend API calls
├── app/          # Next.js App Router pages, layouts, and API routes
├── assets/       # Static application assets
├── component/    # Shared and dashboard-related components
├── components/   # Reusable UI and page components
├── lib/          # Authentication, database, and service configuration
├── type/         # Application data types
└── types/        # Additional shared types
```

## 🔐 Security

- Store MongoDB, Better Auth, and Stripe credentials in environment variables.
- Never commit `.env`, `.env.local`, or production secrets.
- The frontend retrieves the current Better Auth session and sends its token to protected backend endpoints.
- Role permissions must be enforced by the backend; hiding a button in the UI is not a security boundary.

## 👨‍💻 Developer

Built and maintained by **Fuyad**.

- GitHub: [@fuyad254](https://github.com/fuyad254)

---

<p align="center">Made with ❤️ to support blood donation and community care.</p>
