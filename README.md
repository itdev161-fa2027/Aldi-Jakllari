# MERN Stack Blog Application

A full-stack blog application built with MongoDB, Express, React, and Node.js. Users can register, log in, create, edit, and delete blog posts with ownership authorization, organize posts by category, and filter or search posts in real time.

## Features

- **User Authentication & Authorization:** JWT-based registration and login with protected routes so only a post's author can edit or delete it.
- **Full Post CRUD:** Create, read, update, and delete blog posts with client- and server-side validation.
- **Post Categories:** Categorize posts under `General`, `Technology`, `Lifestyle`, `Tutorial`, or `News`, with category badges displayed on post cards and post detail views.
- **Category Filtering:** Filter the home feed by category (`All` or any specific category).
- **Debounced Keyword Search:** Case-insensitive search across post titles and body text with a 300ms debounce, special-character escaping, and one-click clear/reset controls.

## Tech Stack

- **Frontend:** React, React Router, Axios, CSS
- **Backend:** Node.js, Express, Express Validator, JSON Web Tokens (JWT), bcryptjs
- **Database:** MongoDB, Mongoose

## Project Structure

```text
Aldi-Jakllari/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Navbar, PostCard, PostForm, SearchBar, ProtectedRoute
│       ├── context/        # AuthContext for authentication state
│       ├── pages/          # Home, Login, Register, CreatePost, EditPost, PostDetail
│       └── services/       # Axios API client (api.js)
├── config/                 # MongoDB connection setup
├── middleware/             # JWT authentication middleware
├── models/                 # Mongoose User and Post models
├── server.js               # Express API server and routes
├── project-plan.md         # Final project plan, progress, and test results
└── README.md