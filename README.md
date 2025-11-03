# EduSwap Somalia - Educational Marketplace

A C2C marketplace platform for buying and selling educational materials in Somalia. Built with Next.js, Firebase, and Tailwind CSS.

## Features

- 🔐 Google Authentication & Email/Password signup
- 📚 Browse educational materials (textbooks, supplies, electronics)
- 🔍 Search and filter functionality
- 📝 Create product listings with image upload
- 👤 User profiles and personal listings
- 🎨 Modern, responsive design
- 🔥 Firebase backend (Auth, Firestore, Storage)

## Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password and Google providers)
3. Create a Firestore Database
4. Enable Firebase Storage
5. Copy your Firebase config to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }

    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9bae4735
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with AuthProvider
│   ├── page.tsx            # Home page
│   ├── login/              # Login page
│   ├── signup/             # Sign up page
│   ├── browse/             # Browse/search products
│   ├── sell/               # Create product listing
│   ├── profile/            # User profile
│   └── product/[id]/       # Product detail page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   └── ProductCard.tsx     # Product card component
├── contexts/
│   └── AuthContext.tsx     # Authentication context
└── lib/
    └── firebase.ts         # Firebase configuration
```

## Google AI Studio Prompt

Use this prompt with Google AI Studio to build/modify this application:

**Project Title:** EduSwap Somalia - Educational Marketplace

**Description:** Build a modern C2C marketplace platform for buying and selling educational materials in Somalia. The platform should connect students, parents, and educators to trade textbooks, school supplies, and educational electronics.

**Tech Stack:**
- Framework: Next.js 14 with TypeScript
- Styling: Tailwind CSS
- Backend: Firebase (Authentication, Firestore, Storage)
- Authentication: Google Sign-In + Email/Password

**Core Features:**
1. User authentication with Google and email/password
2. Product listing creation with image upload
3. Product browsing with search and filters (category, condition, location)
4. User profiles showing their active listings
5. Product detail pages with seller information
6. Responsive design for mobile and desktop

**Design Requirements:**
- Clean, modern UI inspired by Vinted/OfferUp
- Primary color: Blue (#0ea5e9)
- Card-based layout for product listings
- Mobile-first responsive design
- Loading states and error handling

**Firestore Collections:**
- `users`: User profiles (name, email, location, createdAt)
- `products`: Product listings (title, description, price, category, condition, location, image, userId, createdAt)

**Categories:** Textbooks, School Supplies, Electronics
**Conditions:** New, Like New, Good, Fair

**Pages:**
- Home: Hero section + featured listings
- Browse: Search/filter + product grid
- Sell: Product creation form
- Profile: User info + their listings
- Product Detail: Full product info + seller contact
- Login/Signup: Authentication forms

This marketplace aims to make education more accessible in Somalia by enabling affordable peer-to-peer trading of educational materials.
