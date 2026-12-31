<div align="center">

# 🧭 TripNest — Luxury Travel & Trip Booking Web Application

Live Link :- https://tripnest-7dc8e.firebaseapp.com/

**Curated luxury travel experiences, interactive day-by-day itineraries, and effortless trip booking — built with React, Vite, Bootstrap 5, and Firebase Authentication.**

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=0b1628)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ESModules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=0b1628)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![React Router](https://img.shields.io/badge/React_Router-7.18.7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Firebase](https://img.shields.io/badge/Firebase-13.5.1-FFCA28?style=for-the-badge&logo=firebase&logoColor=0b1628)](https://firebase.google.com/)
[![Axios](https://img.shields.io/badge/Axios-1.22.0-5A29E4?style=for-the-badge&logo=axios&logoColor=white)](https://axios-http.com/)
[![ESLint](https://img.shields.io/badge/ESLint-10.15.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)

</div>

---

> [!NOTE]
> **Repository Scope & Actual Implementation Notice**
>
> This repository contains the **TripNest frontend web application** (`17-tripnest`), configured for deployment on **Firebase Hosting** (`tripnest-7dc8e`).
>
> - **Authentication** is implemented in this repository using **Firebase Authentication** (Email/Password and Google Sign-In) — not JWT.
> - **Backend API, Database (MongoDB/Mongoose), Media Uploads (Multer/Cloudinary), and Admin Panel** source code are **not present in this repository**. The frontend communicates with an external backend API configured via `VITE_BASE_URL`.
> - All sections below strictly reflect the actual source files, routes, API calls, and configurations present in this repository without inventing nonexistent code or credentials.

---

## 📑 Table of Contents

1. [Project Title](#-tripnest--luxury-travel--trip-booking-web-application)
2. [Introduction](#-introduction)
3. [Project Overview](#-project-overview)
4. [Key Features](#-key-features)
5. [User Features](#-user-features)
6. [Admin Features](#-admin-features)
7. [Technology Stack](#-technology-stack)
8. [Project Screenshots](#-project-screenshots)
9. [Project Folder Structure](#-project-folder-structure)
10. [Installation & Setup Instructions](#-installation--setup-instructions)
11. [Frontend Setup](#-frontend-setup)
12. [Backend Setup](#-backend-setup)
13. [Environment Variables](#-environment-variables)
14. [API Endpoints](#-api-endpoints)
15. [MongoDB Database Configuration](#-mongodb-database-configuration)
16. [Cloudinary Image Upload Configuration](#-cloudinary-image-upload-configuration)
17. [Authentication & Authorization](#-authentication--authorization)
18. [How to Run the Project](#-how-to-run-the-project)
19. [Future Improvements](#-future-improvements)
20. [Author Information](#-author-information)
21. [License](#-license)

---

## ✨ Introduction

**TripNest** is a modern, responsive travel discovery and trip booking web application crafted with a luxury editorial design system (deep navy, crisp white, sky blue, and subtle gold accents using *Playfair Display* and *Plus Jakarta Sans*).

Built as a fast Single Page Application (SPA) with **React 19** and **Vite**, TripNest enables travelers to discover curated destinations, search and sort trips, explore rich destination galleries and day-by-day itineraries, authenticate securely with Firebase (Email/Password or Google), submit trip reservations, and manage or cancel their bookings from a personal dashboard.

---

## 📊 Project Overview

| Attribute | Details |
| :--- | :--- |
| **Project Name** | TripNest (`17-tripnest`) |
| **Repository Path** | `17_TripNest/` inside `Prince-Nandoliya/React` |
| **Application Type** | Travel Discovery & Trip Booking SPA (Frontend) |
| **Frontend Framework** | React `19.3.1` + Vite `8.4.0` |
| **UI & Styling** | Bootstrap `5.3.9`, React Bootstrap `2.10.10`, React Icons `5.7.0`, Custom CSS Design System (`src/index.css`) |
| **Routing** | React Router DOM `7.18.7` (`createBrowserRouter`) with lazy-loaded routes & `Suspense` |
| **Authentication** | Firebase Authentication (`firebase/auth` — Email/Password & Google OAuth Popup) |
| **API Communication** | Axios `1.22.0` connected to an external REST API via `VITE_BASE_URL` (25s timeout) |
| **Hosting Configuration** | Firebase Hosting (`firebase.json`, `.firebaserc` → project `tripnest-7dc8e`) |
| **Backend in This Repo** | External (not included in this repository) |
| **Code Quality** | ESLint `10.15.0` with `eslint-plugin-react-hooks` & `eslint-plugin-react-refresh` |

### Application Routes

| Route | Component | Access | Description |
| :--- | :--- | :--- | :--- |
| `/` | `Home` | Public | Hero banner, search bar, popular destinations, featured trips (API), why choose TripNest, testimonials, CTA |
| `/Trips` | `Trips` | Public | Full trip catalog with URL-synced search (`?search=`), difficulty filters, and price/rating sorting |
| `/trips/:id` | `TripsDetails` | Public | Cinematic trip banner, interactive gallery, quick facts, overview, highlights, day-by-day accordion itinerary, inclusions/exclusions, seasonal advice, sticky booking sidebar, and inquiry modal |
| `/login` | `Login` | Public | Split-screen Login / Sign Up form (`?mode=signup`) with password visibility toggle and Google Sign-In |
| `/Booking/:id` | `Booking` | Protected | Reservation form with pre-filled user info, traveler stepper (1–20), live total price calculation, and sticky summary |
| `/my-bookings` | `MyBookings` | Protected | Personal booking dashboard with status stats (Total, Active, Cancelled), booking cards, and cancellation modal |
| `*` (errors) | `ErrorPage` | Public | Custom styled 404 / route error fallback screen |

---

## 🌟 Key Features

- **Luxury Editorial UI**: Responsive Bootstrap 5 layout layered with a custom CSS design system (`--tn-navy`, `--tn-sky`, `--tn-gold`), Google Fonts (*Playfair Display* & *Plus Jakarta Sans*), accessible focus outlines, `prefers-reduced-motion` support, and forced-colors media handling.
- **Lazy-Loaded Routing**: Route-level code splitting with `React.lazy` and `Suspense`, paired with a branded animated loading screen (`src/components/ui/Loding.jsx`).
- **Dynamic Trip Discovery**: Real-time fetching from the external trips API with graceful fallback states on the Home page and retry actions on the Trips catalog page.
- **URL-Driven Search & Filtering**: Search terms sync with URL query parameters (`?search=...`), combined with dynamic difficulty filter pills derived from loaded trips and sorting (Featured, Price Low-to-High, Price High-to-Low, Highest Rated).
- **Rich Trip Detail Experience**: Clickable photo gallery previewing directly inside the hero banner, accordion-based day-by-day itinerary, inclusions/exclusions comparison, and INR (`₹`) price formatting (`en-IN`).
- **Seamless Protected Flows**: Unauthenticated visitors attempting to open `/Booking/:id` or `/my-bookings` are redirected to `/login` with return-path state (`location.state.from`) and routed back after signing in.
- **Resilient Image Handling**: External images use `referrerPolicy="no-referrer"` and automatically fall back to the bundled SVG asset (`src/assets/images/trip-fallback.svg`) on load error.

---

## 👤 User Features

- **Browse & Search Destinations**: Explore iconic destinations (*Maldives*, *Santorini*, *Swiss Alps*, *Ubud, Bali*) or search trips by name, destination, or overview text.
- **Filter & Sort Trips**: Narrow results by trip difficulty level and sort by featured order, price ascending/descending, or highest guest rating.
- **View Full Trip Details**: Inspect trip duration, destination, rating, best time to visit, highlights, gallery photos, day-by-day itinerary, and what is included/excluded.
- **Submit a Trip Inquiry (UI Modal)**: Open the concierge inquiry modal on any trip detail page (*currently handled as client-side confirmation only; see [Future Improvements](#-future-improvements)*).
- **Account Registration & Sign-In**: Create an account or log in using Email & Password, or use one-click **Continue with Google** via Firebase Auth.
- **Book a Trip**: Complete a validated reservation form (name, email, mobile number, preferred departure date with past dates disabled, traveler count stepper from `1` to `20`, and optional special requests) with live grand total calculation.
- **Manage Bookings**: View all personal reservations with summary stats (`Total Bookings`, `Active Trips`, `Cancelled`), status badges (`Pending`, `Confirmed`, `Cancelled`), short booking reference IDs, trip navigation links, and a confirmation modal to cancel active bookings.

---

## 🛡️ Admin Features

> [!IMPORTANT]
> **Not Implemented in This Repository**
>
> There are currently **no admin dashboard pages, admin routes, role-based access checks, or CRUD management forms** inside this repository. If an admin interface exists or is planned, it is managed outside this frontend codebase (see [Future Improvements](#-future-improvements)).

---

## 🛠️ Technology Stack

### Currently Implemented in This Repository

| Layer | Technologies |
| :--- | :--- |
| **Frontend Core** | ![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white) |
| **UI & Styling** | ![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2.10-41E0FD?style=flat-square&logo=reactbootstrap&logoColor=black) ![React Icons](https://img.shields.io/badge/React_Icons-5.7-E91E63?style=flat-square) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) |
| **Routing & HTTP** | ![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Axios](https://img.shields.io/badge/Axios-1.22-5A29E4?style=flat-square&logo=axios&logoColor=white) |
| **Authentication & Hosting** | ![Firebase Auth](https://img.shields.io/badge/Firebase_Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black) ![Firebase Hosting](https://img.shields.io/badge/Firebase_Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=black) |
| **Linting & Tooling** | ![ESLint](https://img.shields.io/badge/ESLint_10-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![Vite Devtools](https://img.shields.io/badge/Vite_Devtools-0.8-646CFF?style=flat-square&logo=vite&logoColor=white) |

### External Backend (Not Present in This Repository)

The frontend is designed to communicate with an external REST API (`VITE_BASE_URL`). If your separate backend service uses **Node.js, Express.js, MongoDB, Mongoose, JWT, Multer, and Cloudinary**, please link or maintain that codebase separately, as none of those packages or source files exist in this repository's `package.json`.

*(Note: `dotenv` `^18.0.10` is listed in `package.json`, though the frontend reads environment variables natively through Vite's `import.meta.env`.)*

---

## 📸 Project Screenshots

> [!TIP]
> UI screenshots have not been added to the repository yet. Capture screenshots of the running app, place them in a folder such as `docs/screenshots/`, and replace the placeholders below.

| View | Preview |
| :--- | :--- |
| **Home Page** | `![Home Page](./docs/screenshots/home.png)` *(Placeholder)* |
| **Explore Trips Catalog** | `![Trips Catalog](./docs/screenshots/trips.png)` *(Placeholder)* |
| **Trip Details & Itinerary** | `![Trip Details](./docs/screenshots/trip-details.png)` *(Placeholder)* |
| **Login & Sign Up** | `![Login Page](./docs/screenshots/login.png)` *(Placeholder)* |
| **Trip Booking Form** | `![Booking Page](./docs/screenshots/booking.png)` *(Placeholder)* |
| **My Bookings Dashboard** | `![My Bookings](./docs/screenshots/my-bookings.png)` *(Placeholder)* |

---

## 📁 Project Folder Structure

Actual repository structure (excluding `node_modules/` and `dist/`):

```text
17_TripNest/
├── public/
│   ├── favicon.svg                  # App favicon
│   └── icons.svg                    # Icon asset
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── dest_bali.jpg        # Popular destination image (Bali)
│   │   │   ├── dest_maldives.jpg    # Popular destination image (Maldives)
│   │   │   ├── dest_santorini.jpg   # Popular destination & auth backdrop (Santorini)
│   │   │   ├── dest_swiss_alps.jpg  # Popular destination image (Swiss Alps)
│   │   │   ├── hero_luxury_travel.jpg # Home page hero background
│   │   │   └── trip-fallback.svg    # Fallback image when remote trip images fail
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── api/
│   │   │   └── Trips.jsx            # Axios API client & trip/booking service functions
│   │   ├── pages/
│   │   │   ├── Booking.jsx          # Protected booking form & live price summary
│   │   │   ├── Home.jsx             # Landing page with hero, search, featured trips & reviews
│   │   │   ├── Login.jsx            # Email/Password & Google Auth page
│   │   │   ├── MyBookings.jsx       # Protected traveler dashboard & cancellation modal
│   │   │   ├── Trips.jsx            # Filterable & sortable trip catalog
│   │   │   └── TripsDetails.jsx     # Trip details, gallery, itinerary & inquiry modal
│   │   └── ui/
│   │       ├── Error.jsx            # 404 / route error boundary page
│   │       ├── Footer.jsx           # Site footer with links & concierge contact info
│   │       ├── Loding.jsx           # Branded orbital loading screen (actual filename)
│   │       ├── NavBar.jsx           # Sticky scroll-aware navigation bar
│   │       └── TripCard.jsx         # Reusable trip summary card
│   ├── config/
│   │   └── Firebase.jsx             # Firebase app, Auth & GoogleAuthProvider setup
│   ├── context/
│   │   └── AuthContext.jsx          # React Context tracking Firebase onAuthStateChanged
│   ├── routes/
│   │   ├── MainLayout.jsx           # Shared layout wrapper (Navbar, Outlet, Footer, scroll handling)
│   │   └── ProtectedRoute.jsx       # Auth guard redirecting unauthenticated users to /login
│   ├── App.css                      # Empty stylesheet (custom styles live in index.css)
│   ├── App.jsx                      # React Router configuration & lazy route definitions
│   ├── index.css                    # TripNest custom design system & responsive styles
│   └── main.jsx                     # App entry point (Bootstrap CSS, AuthContextProvider)
├── .firebaserc                      # Firebase project alias (tripnest-7dc8e)
├── .gitignore                       # Ignores node_modules, dist, .env, logs, IDE files
├── eslint.config.js                 # Flat ESLint configuration
├── firebase.json                    # Firebase Hosting config (SPA rewrites to /index.html)
├── index.html                       # HTML entry with Google Fonts & SEO meta tags
├── package.json                     # Dependencies and npm scripts
├── package-lock.json                # Locked dependency tree
├── README.md                        # Project documentation
└── vite.config.js                   # Vite configuration with React plugin & devtools
```

---

## ⚙️ Installation & Setup Instructions

### Prerequisites

- **Node.js** (LTS version recommended) and **npm**
- A **Firebase** project with **Authentication** enabled (Email/Password and Google sign-in providers)
- A running **TripNest backend API** matching the endpoints documented in [API Endpoints](#-api-endpoints)

### Clone the Repository

```bash
git clone https://github.com/Prince-Nandoliya/React.git
cd React/17_TripNest
```

---

## 💻 Frontend Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Create a `.env` file** in the project root using the template in [Environment Variables](#-environment-variables).

3. **Start the Vite development server:**

   ```bash
   npm run dev
   ```

4. **Available npm scripts** (from `package.json`):

   | Command | Description |
   | :--- | :--- |
   | `npm run dev` | Starts the Vite local development server with HMR and Vite devtools |
   | `npm run build` | Bundles the application for production into `dist/` |
   | `npm run preview` | Previews the production build locally |
   | `npm run lint` | Runs ESLint across all `.js` and `.jsx` files (ignoring `dist/`) |

---

## 🖥️ Backend Setup

> [!IMPORTANT]
> **Backend Not Included in This Repository**
>
> There is **no backend server folder** (Node.js / Express / MongoDB) in this repository. To run trip loading, booking creation, booking retrieval, and cancellation features end-to-end, you need a running backend service that implements the REST endpoints in [API Endpoints](#-api-endpoints).

To connect this frontend to your backend:

1. Start your external TripNest backend server (locally or hosted).
2. Enable **CORS** on the backend so requests from your frontend origin (e.g., `http://localhost:5173` and your Firebase Hosting domain) are allowed.
3. Set `VITE_BASE_URL` in this project's `.env` file to the backend base URL (trailing slashes are automatically stripped by `src/components/api/Trips.jsx`).

---

## 🔐 Environment Variables

Create a `.env` file at the root of the project. Do **not** commit real credentials (`.env` is already listed in `.gitignore`).

```env
# External Backend API Base URL (required for Trips & Bookings API calls)
VITE_BASE_URL=http://localhost:5000

# Firebase Web App Configuration (referenced in src/config/Firebase.jsx)
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id

# Optional (present in local .env template, not currently referenced in src/config/Firebase.jsx)
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

> [!WARNING]
> If `VITE_BASE_URL` is missing or empty, `src/components/api/Trips.jsx` will reject requests with:
> `"API base URL is missing. Please configure VITE_BASE_URL in your environment."`

---

## 🌐 API Endpoints

All HTTP calls are centralized in [`src/components/api/Trips.jsx`](src/components/api/Trips.jsx) using an Axios instance with a `25000` ms timeout and base URL `import.meta.env.VITE_BASE_URL`.

| Method | Endpoint | Function Name | Request Payload / Params | Expected Response |
| :---: | :--- | :--- | :--- | :--- |
| `GET` | `/api/trip/all` | `getAllTrips()` | None | `{ data: Trip[] }` (returns `res.data.data`) |
| `GET` | `/api/trip/getTripsById/:id` | `getTripById(id)` | URL param: `id` (URI-encoded) | `{ data: Trip }` (returns `res.data.data`) |
| `POST` | `/api/booking/add` | `addBooking(bookingData)` | JSON body (see below) | `{ success, message?, data? }` (returns `res.data`) |
| `GET` | `/api/booking/my-bookings/:userId` | `getMyBookings(userId)` | URL param: `userId` (`user.uid`, URI-encoded) | `{ success: boolean, data: Booking[] }` (returns `res.data`) |
| `PATCH` | `/api/booking/cancel/:id` | `cancelBooking(id, userId)` | URL param: `id` + JSON body `{ userId }` | `{ success: boolean, message?: string }` (returns `res.data`) |

### `POST /api/booking/add` Request Payload

Constructed verbatim in [`src/components/pages/Booking.jsx`](src/components/pages/Booking.jsx):

```json
{
  "userId": "firebase_user_uid",
  "tripId": "trip_id_from_route",
  "name": "Traveler Full Name",
  "email": "traveler@example.com",
  "mobile": "+91 98765 43210",
  "persons": 2,
  "travelDate": "2027-03-15",
  "description": "Optional special requests"
}
```

### `PATCH /api/booking/cancel/:id` Request Payload

Constructed in [`src/components/api/Trips.jsx`](src/components/api/Trips.jsx):

```json
{
  "userId": "firebase_user_uid"
}
```

> **Error Handling:** `getErrorMessage()` extracts `error.response?.data?.message`, falling back to `error.message` or `"Request failed"`.

---

## 🗄️ MongoDB Database Configuration

> [!IMPORTANT]
> **Database Configuration Is External**
>
> This repository does **not** include MongoDB connection code, Mongoose models, or database environment variables (such as `MONGO_URI`).

However, based strictly on the properties read by the frontend components (`TripCard.jsx`, `Trips.jsx`, `TripsDetails.jsx`, `Booking.jsx`, and `MyBookings.jsx`), the external backend API is expected to return documents matching these field shapes:

### Expected `Trip` Object Shape (Frontend Contract)

| Field | Used In | Notes |
| :--- | :--- | :--- |
| `_id` | `Home`, `Trips`, `TripCard`, `MyBookings` | Unique trip identifier used for React keys and `/trips/:id` |
| `name` | `Trips`, `TripCard`, `TripsDetails`, `Booking`, `MyBookings` | Trip title |
| `destination` | `Trips`, `TripCard`, `TripsDetails`, `Booking`, `MyBookings` | Location name (searchable) |
| `price` | `Trips`, `TripCard`, `TripsDetails`, `Booking` | Per-person price formatted as INR (`₹`) |
| `duration` | `TripCard`, `TripsDetails`, `Booking` | Duration label |
| `difficulty` | `Trips`, `TripCard`, `TripsDetails` | Used to build dynamic filter pills on `/Trips` |
| `rating` | `Trips`, `TripCard`, `TripsDetails` | Numeric/display rating (sortable) |
| `overview` | `Trips`, `TripCard`, `TripsDetails` | Trip summary (searchable) |
| `images` | `TripCard`, `TripsDetails`, `Booking`, `MyBookings` | Array of image URLs (`images[0]` used as primary cover) |
| `gallery` | `TripsDetails` | Optional array of gallery image URLs (falls back to `images`) |
| `highlights` | `TripsDetails` | Optional array of highlight strings |
| `itinerary` | `TripsDetails` | Optional array of `{ title, description }` day objects |
| `inclusions` | `TripsDetails` | Optional array of included item strings |
| `exclusions` | `TripsDetails` | Optional array of excluded item strings |
| `bestTimeToVisit` | `TripsDetails` | Optional seasonal recommendation string |

### Expected `Booking` Object Shape (Frontend Contract)

| Field | Used In | Notes |
| :--- | :--- | :--- |
| `_id` | `MyBookings` | Unique booking ID (last 6 characters displayed as uppercase ref code) |
| `tripId` | `MyBookings` | Populated trip object (`_id`, `name`, `destination`, `images`) |
| `name`, `email`, `mobile` | `MyBookings` | Traveler contact details |
| `persons` | `MyBookings` | Number of travelers |
| `travelDate` | `MyBookings` | Date string formatted with `toLocaleDateString("en-IN", ...)` |
| `totalPrice` | `MyBookings` | Total booking amount formatted as INR (`₹`) |
| `status` | `MyBookings` | `"Confirmed"`, `"Cancelled"`, or default/pending (`"Pending"` fallback) |

---

## ☁️ Cloudinary Image Upload Configuration

> [!IMPORTANT]
> **Multer & Cloudinary Are Not Implemented in This Repository**
>
> There is **no** Multer middleware, file upload form, or Cloudinary SDK configuration in this repository.

How images are actually handled in this frontend:

- **Static local imagery** (hero background, popular destination cards, auth page background, fallback illustration) is bundled directly from `src/assets/images/`.
- **Dynamic trip images** returned by the backend API (`trip.images` and `trip.gallery`) can be any HTTPS image URL (including Cloudinary-hosted URLs served by your external backend).
- Every remote `<img>` sets `referrerPolicy="no-referrer"` and handles failures via an `onError` fallback to `src/assets/images/trip-fallback.svg`.

---

## 🔒 Authentication & Authorization

Authentication is handled client-side using **Firebase Authentication** (`firebase` `^13.5.1`). **JWT generation/verification is not implemented in this repository.**

### How Auth Works in This App

1. **Firebase Initialization (`src/config/Firebase.jsx`)**
   - Initializes Firebase using the `VITE_FIREBASE_*` environment variables.
   - Exports `auth = getAuth(app)` and `GoogleProvider = new GoogleAuthProvider()`.

2. **Global Auth State (`src/context/AuthContext.jsx`)**
   - Wraps `<App />` inside `src/main.jsx`.
   - Subscribes to `onAuthStateChanged(auth, ...)` and exposes `{ user, loading }` through `authContext`.

3. **Sign-In / Sign-Up Flows (`src/components/pages/Login.jsx`)**
   - **Email & Password Login**: `signInWithEmailAndPassword(auth, email, password)`
   - **Email & Password Sign Up**: `createUserWithEmailAndPassword(auth, email, password)` (triggered via tab switch or `/login?mode=signup`)
   - **Google OAuth**: `signInWithPopup(auth, GoogleProvider)`
   - Maps common Firebase error codes (`auth/invalid-credential`, `auth/wrong-password`, `auth/user-not-found`, `auth/email-already-in-use`, `auth/weak-password`, `auth/popup-closed-by-user`) to user-friendly messages.
   - Redirects users back to `location.state?.from` or `/Trips` after authentication.

4. **Sign-Out (`src/components/ui/NavBar.jsx`)**
   - Calls `signOut(auth)` and navigates to `/login`.

5. **Route Protection (`src/routes/ProtectedRoute.jsx`)**
   - Guards `/Booking/:id` and `/my-bookings`.
   - Displays the branded `Loading` screen while Firebase resolves the auth session.
   - Redirects unauthenticated users to `/login` with `{ state: { from: location.pathname }, replace: true }`.

6. **API User Identification**
   - The frontend passes Firebase `user.uid` when creating, fetching, and cancelling bookings. Note that **no `Authorization: Bearer <token>` header** is currently attached by the Axios client in `src/components/api/Trips.jsx`.

---

## 🚀 How to Run the Project

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure .env with VITE_BASE_URL and VITE_FIREBASE_* values

# 3. Start the dev server
npm run dev
```

Open the local URL printed by Vite in your browser (typically `http://localhost:5173`).

### Lint & Production Build

```bash
# Run ESLint checks
npm run lint

# Build production bundle into dist/
npm run build

# Locally preview the production build
npm run preview
```

### Deploy to Firebase Hosting

This repository is preconfigured with `firebase.json` (serving `dist/` with SPA rewrites to `/index.html`) and `.firebaserc` (default project: `tripnest-7dc8e`):

```bash
# Build first
npm run build

# Deploy using Firebase CLI (ensure you are authenticated and have access to the configured project)
npx firebase-tools deploy --only hosting
```

*(Update `.firebaserc` with your own Firebase project ID if deploying to your own account.)*

---

## 🔮 Future Improvements

- **Connect the Trip Inquiry Modal**: Persist inquiries submitted in `TripsDetails.jsx` to a backend endpoint instead of local state confirmation.
- **Pass Hero Search Filters**: Forward the selected `travelDate` and `travelers` values from the Home hero search bar to `/Trips` (and optionally pre-fill `/Booking/:id`).
- **Verify Backend Auth Tokens**: Attach Firebase ID tokens (`Authorization: Bearer <token>`) to Axios requests and verify them server-side instead of trusting a raw `userId` parameter.
- **Add Backend & Admin Repository Documentation**: Link the companion Node.js/Express/MongoDB/Cloudinary backend repository and add an Admin dashboard for managing trips, media uploads, and booking statuses.
- **Add Automated Testing**: Introduce unit and integration tests (e.g., Vitest + React Testing Library) covering search/filtering, auth guards, booking price calculation, and cancellation flows.
- **Payment Integration**: Add online checkout (e.g., Razorpay/Stripe) for booking confirmation.
- **Add UI Screenshots & Live Demo Link**: Populate `docs/screenshots/` and add the live Firebase Hosting URL once finalized.
- **Remove Unused Dependency**: Clean up `dotenv` from `package.json` if not needed by Vite, and standardize route/file casing (e.g., `Loding.jsx` → `Loading.jsx`, consistent lowercase route paths).

---

## 👨‍💻 Author Information

- **Author:** Prince Nandoliya
- **GitHub Repository:** [Prince-Nandoliya/React](https://github.com/Prince-Nandoliya/React)
- **Project:** TripNest — Travel & Trip Booking Web Application

---

## 📄 License

No `LICENSE` file is currently included in this repository. All rights reserved by the author unless a license file is added later (recommended: [MIT License](https://choosealicense.com/licenses/mit/) if open-sourcing).
