
# PixelMart — Digital Product Marketplace

PixelMart is a responsive multi-vendor digital product marketplace where buyers can discover, purchase, and download digital products, while sellers can publish and manage their products.

## Live URL

- **Live Website:** [Live](https://pixelmart-client-seven.vercel.app/)
- **Backend API:** [Live](https://pixelmart-server-10.vercel.app/)

## Features

### Public Marketplace
- Responsive homepage with featured products, trending products, featured creators, and customer reviews.
- Explore approved digital products.
- Product search by name, description, and tags.
- Server-side filtering by category, price range, rating, and file type.
- Sorting by price, recently added, and popularity.
- Pagination.
- Product details with seller information, pricing, preview images, file type, and reviews.
- Public seller profiles.
- About, Contact, Become a Seller, Privacy Policy, and Terms & Conditions pages.

### Authentication
- Email and password authentication using Better Auth.
- MongoDB Adapter.
- JWT authentication.
- Buyer role assigned by default.
- Role-based dashboard navigation.
- Session persistence after page reload.
- Protected routes.

### Buyer Dashboard
- Dashboard overview.
- My Purchases and order details.
- Create, update, and delete eligible reviews.
- Buyer profile management.

### Seller Dashboard
- Seller application and application status.
- Seller dashboard overview.
- Add, update, view, and delete own products.
- Product approval status and rejection reason.
- Sales and earnings reports.
- Reviews for own products.
- Seller profile management.

### Admin Dashboard
- Dashboard overview and statistics.
- User management.
- Block and unblock users.
- Change user roles.
- Seller application approval and rejection.
- Product approval, rejection, archive, and deletion.
- Order management.
- Payment management.
- Review moderation.

### UI Features
- Fully responsive design for mobile, tablet, and desktop.
- Reusable components.
- Loading and empty states.
- Toast notifications.
- Responsive dashboard layouts.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Better Auth
- MongoDB Adapter
- JWT Client Plugin
- React Toastify
- Lucide React
- Fetch API
- Vercel

## Installation

```bash
git clone https://github.com/suhitajahan-Easha/pixelmart-client
cd pixelmart-client
npm install
```

## Environment Variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000

BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secret_key

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

Configure the variables according to your Better Auth setup.

Never expose secret keys using `NEXT_PUBLIC_`.

## Run Locally

```bash
npm run dev
```

Visit:

http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## API Integration

The frontend communicates with the Express backend using a reusable `apiFetch` helper.

The helper:
- Sends API requests.
- Adds the Authorization Bearer token from Better Auth.
- Handles JSON request bodies.
- Handles API errors.

## Project Structure

```text
src/
├── app/
├── components/
├── lib/
│   ├── auth-client.ts
│   └── api.ts
├── services/
└── types/
```

## Repositories

- **Frontend:** [Live](https://pixelmart-client-seven.vercel.app/)
- **Backend:** [Live](https://pixelmart-server-10.vercel.app/)

## PixelMart

PixelMart — Digital Product Marketplace.
