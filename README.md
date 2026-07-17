# EventHub — Event Registration System (MERN Stack)

A full-stack, production-quality event registration application built with **MongoDB, Express, React (Vite), and Node.js**, styled with **Tailwind CSS**.

---

## ✨ Features

**User side**
- Clean registration form (Name, Email, Phone, Event dropdown)
- Client-side + server-side validation
- Toast notifications on success/error
- Form resets automatically after successful submission

**Admin side**
- Dashboard listing all registrations (table on desktop, cards on mobile)
- Filter registrations by event
- Delete a registration
- Live stats: total registrations, events with sign-ups, current filter
- Loading states and an empty state ("No registrations yet")

---

## 🧱 Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React 18 + Vite, React Router, Axios, hand-written modern CSS (design tokens, gradients, animations), react-hot-toast, lucide-react |
| Backend    | Node.js + Express                   |
| Database   | MongoDB + Mongoose                  |

---

## 📁 Folder Structure

```
event-registration-system/
│
├── backend/
│   ├── controllers/
│   │   └── registrationController.js
│   ├── models/
│   │   └── Registration.js
│   ├── routes/
│   │   └── registrationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── components/
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── RegistrationForm.jsx
    │   │   ├── RegistrationTable.jsx
    │   │   └── StatCard.jsx
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx
    │   │   └── RegisterPage.jsx
    │   ├── App.jsx
    │   ├── constants.js
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

> **Styling note:** No CSS framework is used. All styling lives in `src/index.css` as a hand-rolled design system — CSS custom properties (colors, shadows, radii), gradients, keyframe animations, and responsive media queries — kept out of the JSX so components stay readable.

---

## 🚀 Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ installed
- MongoDB running locally, **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Clone / unzip the project
Unzip the project and open a terminal in the `event-registration-system` folder.

### 2. Backend setup

```bash
cd backend
npm install
```

Create your environment file:

```bash
# Mac/Linux
cp .env.example .env

# Windows (PowerShell)
copy .env.example .env
```

Edit `.env` and set your MongoDB connection string:

```env
# Local MongoDB
MONGO_URI=mongodb://127.0.0.1:27017/event_registration_db

# OR MongoDB Atlas
# MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/event_registration_db?retryWrites=true&w=majority

PORT=5000
```

Start the backend server:

```bash
npm run dev      # with nodemon (auto-restart)
# or
npm start        # plain node
```

You should see:
```
✅ MongoDB connected successfully
✅ Server running on http://localhost:5000
```

### 3. Frontend setup

Open a **second terminal**:

```bash
cd frontend
npm install
```

(Optional) create a `.env` if your backend runs on a different URL/port:

```bash
cp .env.example .env
```

Start the frontend dev server:

```bash
npm run dev
```

Vite will start on **http://localhost:5173**.

### 4. Open the app
- Registration page: [http://localhost:5173/](http://localhost:5173/)
- Admin dashboard: [http://localhost:5173/admin](http://localhost:5173/admin)

---

## 🔌 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint                  | Description                          |
|--------|----------------------------|---------------------------------------|
| POST   | `/register`                | Create a new registration            |
| GET    | `/registrations`           | Get all registrations (`?event=` optional filter) |
| DELETE | `/registrations/:id`       | Delete a registration by ID          |

**POST /api/register — body**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+11234567890",
  "event": "Tech Innovators Summit 2026"
}
```

**Success response**
```json
{
  "success": true,
  "message": "Registration successful!",
  "data": { "_id": "...", "name": "Jane Doe", "...": "..." }
}
```

---

## 🗄️ MongoDB Schema

```js
{
  name: String,       // required, min 2 chars
  email: String,      // required, validated email format
  phone: String,      // required, validated phone format
  event: String,      // required, one of the predefined events
  createdAt: Date,    // defaults to Date.now
}
```

---

## 🛠️ Troubleshooting

- **"Failed to load registrations" / network error** → Make sure the backend is running on port 5000 and `MONGO_URI` is correct.
- **CORS errors** → The backend already has `cors()` enabled for all origins; ensure you're calling `http://localhost:5000/api` (default) or the URL set in `frontend/.env`.
- **MongoDB connection refused** → Make sure `mongod` is running locally, or that your Atlas IP allowlist includes your current IP.
- **Port already in use** → Change `PORT` in `backend/.env`, and update `VITE_API_URL` in `frontend/.env` to match.

---

## 📦 Production Build

```bash
cd frontend
npm run build
```

This outputs a static build in `frontend/dist`, which can be served by any static host (Netlify, Vercel, nginx, etc.) as long as it points to a deployed backend URL via `VITE_API_URL`.

---

Built with ❤️ using the MERN stack.
