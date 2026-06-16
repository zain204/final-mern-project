# Flavors of Lahore — Project Structure

This document describes every folder and file in the project.

---

## Root Level

```
FlavorsOfLahore/
├── frontend/              # React frontend application
├── backend/               # Node.js + Express + MongoDB API
├── .gitignore             # Git ignore rules (node_modules, .env, dist)
├── package.json           # Root helper scripts (install & run both apps)
├── README.md              # Setup and run instructions
└── PROJECT_STRUCTURE.md   # This file — full project layout
```

### Root files (kept on purpose)

| File | Purpose |
|------|---------|
| `.gitignore` | Prevents committing secrets, `node_modules`, and build output |
| `package.json` | Runs `npm run install:all`, `dev:frontend`, `dev:backend` from the root |
| `README.md` | Quick start guide for the project |

---

## Frontend (`frontend/`)

React + Vite restaurant website.

```
frontend/
├── public/                        # Static assets (served as-is)
│   ├── audios/
│   │   └── jingle.mp3             # Restaurant background audio
│   └── images/
│       ├── chef1.jpg
│       ├── chef2.jpg
│       ├── chef3.jpg
│       ├── dish1.jpg
│       ├── dish2.jpg
│       ├── dish3.jpg
│       ├── header.png
│       └── logo.png
│
├── src/
│   ├── components/                # Reusable UI components
│   │   ├── AboutIntro.jsx
│   │   ├── BestSelling.jsx
│   │   ├── Beverages.jsx
│   │   ├── BranchesTable.jsx
│   │   ├── ChefsRecommendations.jsx
│   │   ├── ChefsSection.jsx
│   │   ├── ContactForm.jsx      # Contact page form
│   │   ├── CustomerReviews.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx             # Navigation + dark mode toggle
│   │   ├── HomeHero.jsx
│   │   ├── KitchenVideo.jsx
│   │   ├── MainCourseTable.jsx
│   │   ├── MenuIntro.jsx
│   │   ├── MessageItem.jsx        # Single contact message card
│   │   ├── MessageList.jsx        # List of saved contact messages
│   │   ├── MissionValues.jsx
│   │   ├── PopularDishes.jsx
│   │   ├── ReservationForm.jsx    # Reservation page form
│   │   ├── ReservationItem.jsx    # Single reservation card
│   │   ├── ReservationList.jsx    # List of saved reservations
│   │   ├── RestaurantAudio.jsx
│   │   ├── SpecialOffer.jsx
│   │   ├── Starters.jsx
│   │   ├── TodaysSpecials.jsx
│   │   └── WhyChooseUs.jsx
│   │
│   ├── layout/
│   │   └── Layout.jsx             # Shared page wrapper (header + footer)
│   │
│   ├── pages/                     # Route-level page components
│   │   ├── About.jsx
│   │   ├── Contact.jsx            # Contact page (uses API)
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   └── Reservation.jsx        # Reservation page (uses API)
│   │
│   ├── styles/
│   │   ├── darkMode.css           # Dark theme styles
│   │   ├── style.css              # Main stylesheet
│   │   └── styleResponsive.css    # Responsive / mobile styles
│   │
│   ├── utils/
│   │   ├── api.js                 # Fetch helpers for backend API
│   │   └── darkMode.js            # Dark mode toggle logic
│   │
│   ├── App.jsx                    # Routes and main app shell
│   └── main.jsx                   # React entry point
│
├── eslint.config.js               # ESLint configuration
├── index.html                     # HTML entry (loads main.jsx)
├── package.json                   # Frontend dependencies & scripts
├── package-lock.json              # Locked dependency versions
└── vite.config.js                 # Vite config + API proxy to backend
```

### Frontend scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (`http://localhost:5173`) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Backend (`backend/`)

Express REST API with Mongoose and MongoDB Atlas.

```
backend/
├── config/
│   └── db.js                      # MongoDB Atlas connection
│
├── models/                        # Mongoose schemas & models
│   ├── Contact.js                 # Contact message model
│   └── Reservation.js             # Table reservation model
│
├── routes/                        # API route handlers
│   ├── contactRoutes.js           # GET, POST, DELETE /api/contacts
│   └── reservationRoutes.js       # GET, POST, DELETE /api/reservations
│
├── .env                           # Secrets (MongoDB URI, port) — not in git
├── .env.example                   # Template for .env setup
├── package.json                   # Backend dependencies & scripts
├── package-lock.json              # Locked dependency versions
└── server.js                      # Express app entry point
```

### Backend scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start server with auto-restart on file changes |
| `npm start` | Start server (production) |

### API routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/api/reservations` | Fetch all reservations |
| POST | `/api/reservations` | Create a reservation |
| DELETE | `/api/reservations/:id` | Delete a reservation |
| GET | `/api/contacts` | Fetch all contact messages |
| POST | `/api/contacts` | Save a contact message |
| DELETE | `/api/contacts/:id` | Delete a contact message |

### Database collections (MongoDB Atlas)

| Collection | Model | Fields |
|------------|-------|--------|
| `reservations` | Reservation | name, email, phone, guests, date, time, occasion, comments |
| `contacts` | Contact | name, email, subject, message |

---

## How frontend and backend connect

```
Browser (localhost:5173)
        │
        │  /api/* requests
        ▼
Vite proxy (vite.config.js)
        │
        ▼
Express server (localhost:5000)
        │
        ▼
MongoDB Atlas (flavorsoflahore database)
```

- Frontend calls `/api/...` via `src/utils/api.js`
- Vite proxies those requests to `http://localhost:5000`
- Backend saves and reads data from MongoDB Atlas using Mongoose

---

## Folders not committed to Git

These are generated locally and listed in `.gitignore`:

- `frontend/node_modules/`
- `backend/node_modules/`
- `frontend/dist/`
- `backend/.env`
