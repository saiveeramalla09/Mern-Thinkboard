# ThinkBoard – MERN Notes Application

ThinkBoard is a full-stack notes application built using the MERN stack. It allows users to securely create, manage, update, and delete their personal notes.

**Live Demo:** https://mern-thinkboard-q6g2.onrender.com/

## Features

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected frontend routes.
- Backend authentication middleware.
- User-specific notes with ownership validation.
- Create, read, update, and delete notes.
- Persistent login using browser local storage.
- Axios request interceptor for automatic JWT attachment.
- API rate limiting using Upstash Redis.
- Responsive user interface.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, React Router, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios |
| Rate Limiting | Upstash Redis |
| Build Tool | Vite |

## Authentication Architecture

1. Users register with their name, email, and password.
2. Passwords are hashed using bcrypt before database storage.
3. During login, bcrypt verifies the submitted password.
4. The backend generates a signed JWT containing the user's ID.
5. The frontend stores the authentication state and token.
6. Axios attaches the JWT to protected API requests.
7. Backend middleware verifies the token and identifies the authenticated user.
8. Note controllers enforce ownership so users can access only their own notes.

## Project Structure

```text
Mern-Thinkboard/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── lib/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB
- Upstash Redis credentials

### 1. Clone the repository

```bash
git clone https://github.com/saiveeramalla09/Mern-Thinkboard.git
cd Mern-Thinkboard
```

### 2. Install dependencies

Install backend and frontend dependencies separately:

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure environment variables

Create `backend/.env`:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
UPSTASH_REDIS_REST_URL=your_redis_url
UPSTASH_REDIS_REST_TOKEN=your_redis_token
PORT=5001
NODE_ENV=development
```

Never commit your `.env` file or expose your secrets.

### 4. Start the backend

```bash
cd backend
npm run dev
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/notes` | Fetch user's notes |
| GET | `/api/notes/:id` | Fetch a specific note |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

Note endpoints require a valid JWT:

```http
Authorization: Bearer <your_jwt_token>
```

## Concepts Practiced

- REST API development
- React Context API and state management
- Express middleware
- Password hashing and authentication
- JWT verification
- Authentication vs authorization
- MongoDB relationships and Mongoose models
- Environment variable management
- Frontend-backend integration
- API rate limiting

## Future Improvements

- Automated testing
- Password reset functionality
- Google OAuth authentication
- Search and filtering
- AI-powered note summarization
- Improved session security

---

**Built as a hands-on project to learn and implement full-stack web development using the MERN stack.**
