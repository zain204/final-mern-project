# Flavors of Lahore

Restaurant website with React frontend and Node.js + MongoDB backend.

## Project Structure

```
FlavorsOfLahore/
├── frontend/              # React + Vite app
├── backend/               # Express + Mongoose API
├── package.json           # Root scripts to run both
├── README.md              # Setup and run guide
└── PROJECT_STRUCTURE.md   # Full folder & file documentation
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for a complete breakdown of every folder and file.

## Setup

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure MongoDB

Copy `backend/.env.example` to `backend/.env` and add your MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/flavorsoflahore?retryWrites=true&w=majority
PORT=5000
```

### 3. Run the project

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Then open the URL shown in the frontend terminal (usually `http://localhost:5173`).

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reservations` | Get all reservations |
| POST | `/api/reservations` | Create reservation |
| DELETE | `/api/reservations/:id` | Delete reservation |
| GET | `/api/contacts` | Get all messages |
| POST | `/api/contacts` | Send message |
| DELETE | `/api/contacts/:id` | Delete message |
