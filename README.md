# MadGram

A full stack social media web app built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and JWT authentication. The project is structured for separate frontend and backend deployment and is suitable for portfolio or internship submission.

## Features

- User signup and login with hashed passwords via `bcrypt`
- JWT authentication with protected frontend routes
- Personal profile page with user details and authored posts
- Public profile browsing for other users
- Global post feed with create, delete, like/unlike, comments, and image uploads
- Demo people directory with seeded users and sample posts
- Soft pink responsive UI theme with dark/light mode
- Publish celebration with falling confetti animation after posting
- Responsive Tailwind UI with loading states and error handling
- Seeded demo users and posts for quick exploration after first startup
- Deployment-ready environment configuration for Vercel, Render/Railway, and MongoDB Atlas

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios
- Backend: Node.js, Express, Mongoose, JWT, bcrypt, CORS, Multer
- Database: MongoDB Atlas or local MongoDB

## Project Structure

```text
Root/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    server.js

  frontend/
    src/
      components/
      pages/
      services/
      App.jsx
```

## Local Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd madgram
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment variables

Create `.env` files from the provided examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend `.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_strong_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run locally

Use two terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Or from the project root:

```bash
npm run dev
```

### 4. Open the app

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/users/me`
- `GET /api/users`
- `GET /api/users/:id`
- `GET /api/posts`
- `POST /api/posts` (supports `multipart/form-data` for image upload)
- `DELETE /api/posts/:id`
- `POST /api/posts/:id/like`
- `POST /api/posts/:id/comment`

## Demo Accounts

On a fresh database, the backend seeds demo users and posts automatically:

- `aarav@example.com` / `password123`
- `riya@example.com` / `password123`
- `kabir@example.com` / `password123`

You can also create your own account and browse the seeded profiles from the `People` page.

## UI Highlights

- Soft pink visual theme across buttons, cards, accents, and avatars
- Clean responsive layout for desktop and mobile
- Dark/light mode toggle in the navbar
- Confetti celebration after successfully publishing a post
- Public user cards and public profile views

## Deployment

### Frontend on Vercel

- Import the `frontend` folder as a Vercel project
- Set `VITE_API_URL` to your deployed backend URL plus `/api`
- Build command: `npm run build`
- Output directory: `dist`

### Backend on Render or Railway

- Import the `backend` folder as a separate service
- Set environment variables: `PORT`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV`
- Start command: `npm start`

### MongoDB Atlas

- Create a cluster and database user
- Add your backend host IP or allow access as needed
- Copy the Atlas connection string into `MONGODB_URI`

## Submission Notes

- The frontend and backend are independently deployable
- Authentication state is stored in `localStorage`
- Route guards prevent unauthenticated access to protected pages
- Backend includes input validation, ownership checks, file upload handling, and centralized error handling
- Demo content is auto-seeded only when the database is empty

## Future Improvements

- Image upload with Cloudinary or Uploadcare
- Post pagination or infinite scroll
- Edit profile and avatar upload
- Real-time notifications with Socket.IO

## GitHub Upload

If this folder is not already a Git repository, run:

```bash
git init
git add .
git commit -m "Initial commit - MadGram app"
```

Then create a new empty GitHub repository and connect it:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

If GitHub asks for authentication, sign in with GitHub Desktop, Git Credential Manager, or a Personal Access Token.
