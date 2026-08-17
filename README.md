# Ultra

Ultra is a full-stack parent dashboard for discovering courses for children.

The project was built as a Full Stack Developer Internship assignment to demonstrate frontend and backend development skills using React, Tailwind CSS, Node.js, Express, and SQLite.

## Live Demo & Repository

- **Live Application:** https://urja-talents-assignment-ihau.vercel.app/
- **Backend API:** https://ultra-backend-796t.onrender.com
- **GitHub Repository:** https://github.com/DMANOJKUMAR16/Urja-Talents-Assignment

## Features

### Authentication

- Parent sign-up
- Parent login
- JWT-based authentication
- Protected dashboard route
- Persistent login session
- Logout

### Parent Dashboard

- Displays logged-in parent's information
- Responsive dashboard layout
- Course search
- Course cards with teacher and course information

### Course Search

Courses can be searched by:

- Course name
- Subject

Courses can be filtered by:

- Grade
- Subject
- Minimum price
- Maximum price
- Minimum teacher rating

Additional functionality:

- Combine multiple filters
- Sort by price
- Sort by teacher rating
- Pagination
- No-results state
- Reset filters

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

### Backend

- Node.js
- Express
- SQLite
- better-sqlite3
- JWT
- bcryptjs

## Project Structure

```text
ultra/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── courseController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── courseRoutes.js
│   │   └── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CourseCard.jsx
│   │   │   ├── CourseFilters.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Data Storage

The application uses SQLite for local data storage.

The database stores user and course data. SQLite was chosen because the assignment allows local SQLite storage and does not require a hosted database.

### Example Course Row

| Field | Example |
|---|---|
| ID | 1 |
| Name | Mathematics Fundamentals |
| Subject | Mathematics |
| Grade | Grade 6 |
| Price | ₹799 |
| Teacher | Priya Sharma |
| Teacher Rating | 4.8 |
| Description | Build strong mathematical foundations through practical lessons. |

## API

### Authentication

```text
POST /api/auth/signup
POST /api/auth/login
GET  /api/auth/me
```

### Courses

```text
GET /api/courses
```

### Course Query Parameters

The course API supports:

```text
search
grade
subject
minPrice
maxPrice
minRating
sort
page
limit
```

### Example Request

```text
GET /api/courses?subject=Mathematics&minPrice=1000&minRating=4.8
```

This combines multiple filters and returns courses matching all specified conditions.

## Running Locally

### 1. Clone the Repository

```bash
git clone https://github.com/DMANOJKUMAR16/Urja-Talents-Assignment.git
cd Urja-Talents-Assignment
```

### 2. Start the Backend

Open a terminal:

```bash
cd backend
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Authentication Flow

```text
Sign up / Login
       ↓
Backend validates credentials
       ↓
Password is verified / hashed
       ↓
JWT token is generated
       ↓
Token is stored in the browser
       ↓
Protected API requests include Bearer token
       ↓
Backend verifies JWT
       ↓
Protected dashboard access
```

## Course Search Flow

```text
User enters search / filters
       ↓
Frontend builds query parameters
       ↓
GET /api/courses
       ↓
Backend applies search and filters
       ↓
Backend sorts and paginates results
       ↓
JSON response
       ↓
Course cards updated in the dashboard
```

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected API routes require a valid Bearer token.
- Protected frontend routes redirect unauthenticated users to the login page.
- Authentication state is restored after refreshing the browser.

## What I Would Improve

If this project were developed beyond the assignment scope, I would add:

- Course details and booking flow
- Parent profile management
- Saved/favourite courses
- More advanced course recommendations
- Teacher profiles
- Automated backend tests
- API documentation
- Production database such as PostgreSQL
- Separate frontend and backend deployment
- Better analytics for course discovery

## Development Approach

The project was developed incrementally with separate Git commits for major features.

Major implementation stages included:

- Full-stack project setup
- Authentication API
- Protected API routes
- Course search and filtering
- Frontend routing and authentication context
- Login page
- Signup page
- Parent course dashboard

Git was used throughout development to maintain clear feature-based commits and working checkpoints.

## License

This project was created as part of a Full Stack Developer Internship assignment.
