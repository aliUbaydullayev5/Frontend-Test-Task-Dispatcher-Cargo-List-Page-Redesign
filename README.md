# Sarbon — Dispatcher Cargo List

Dispatcher cargo list page redesign. Frontend test task.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env.local` in the root with the following variables:
   ```
   API_BASE=https://api.sarbon.me/v1
   CLIENT_TOKEN=your_client_token
   USER_TOKEN=your_user_token
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Features

- Cargo list with filtering, sorting and search
- Pagination with 10 / 20 / 50 items per page
- Loading skeleton, error state, empty state
- Favorites via localStorage
- 3 languages: Uzbek, Russian, English
- Responsive design

## Deployment

Deployed on Vercel: [live demo link]
