# Hospital Management System

A premium, enterprise-ready Hospital Management System built with React, Vite, and Tailwind CSS. 

## Features
- **Patient Management**: Full patient CRUD, demographics, and clinical history.
- **Appointment Scheduling**: Calendar, booking, rescheduling, and conflict resolution.
- **Clinical Workflows**: Doctor dashboard, clinical notes, lab requests, and prescriptions.
- **Laboratory**: Manage test requests, processing, and results entry.
- **Pharmacy**: Inventory management and prescription dispensing.
- **Billing**: Invoices, payment tracking, and financial overview.
- **Role-Based Access Control**: Different views and capabilities for Admins, Doctors, and Staff.

## Tech Stack
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Radix UI (shadcn/ui)
- Recharts
- Lucide Icons
- TypeScript

## Development Setup

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Variables:**
   Copy \`.env.example\` to \`.env.local\` and fill in the required values.
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

3. **Start Development Server:**
   \`\`\`bash
   npm run dev
   \`\`\`
   The application will be available at \`http://localhost:3000\`.

## Production Build

To create a production build for deployment:

\`\`\`bash
npm run build
\`\`\`

This will output optimized static files to the \`dist\` directory, which can be deployed to any static host (like Vercel, Netlify, or standard web servers).

## Deployment to Vercel

This repository is pre-configured and ready to be deployed to Vercel.

1. Push your code to a GitHub repository.
2. Go to your Vercel dashboard and click **Add New** -> **Project**.
3. Import the repository.
4. Framework Preset should automatically be set to **Vite**.
5. Add any required environment variables (e.g., Supabase URLs if connected to a backend).
6. Click **Deploy**.

## Architecture & Data Layer

Currently, the application runs on a robust mock data layer (`DataContext.tsx`) simulating a relational database. This allows for full end-to-end frontend testing and UI validation. 

To connect to a real backend (e.g., REST API or Supabase):
1. Swap out the implementations in `DataContext.tsx` to make asynchronous API calls.
2. Use a data fetching library like React Query or SWR for remote state management.
