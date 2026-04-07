# 📚 BookShelf Manager — Full Stack Mini Project

A complete **Book Search Application** built with React JS, Node.js + Express, and MongoDB.

---

## 🗂️ Project Folder Structure

```
book-search-app/
│
├── backend/                    ← Node.js + Express API
│   ├── config/
│   │   └── db.js               ← MongoDB connection
│   ├── controllers/
│   │   └── bookController.js   ← Business logic (CRUD functions)
│   ├── models/
│   │   └── Book.js             ← Mongoose schema
│   ├── routes/
│   │   └── bookRoutes.js       ← API route definitions
│   ├── .env                    ← Environment variables
│   ├── server.js               ← Express server entry point
│   └── package.json
│
├── frontend/                   ← React JS Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx      ← Top navigation bar
│   │   │   ├── SearchBar.jsx   ← Search input component
│   │   │   └── BookTable.jsx   ← MUI DataGrid table
│   │   ├── pages/
│   │   │   ├── BookListPage.jsx     ← Main page (list + search)
│   │   │   └── AddEditBookPage.jsx  ← Add / Edit form page
│   │   ├── services/
│   │   │   └── bookService.js  ← All Axios API calls
│   │   ├── App.jsx             ← Root component + Routing
│   │   └── index.js            ← React entry point
│   └── package.json
│
└── README.md
```

---

## 🛠️ Tech Stack

| Layer      | Technology                    |
|------------|-------------------------------|
| Frontend   | React JS, Material UI, Axios  |
| Backend    | Node.js, Express.js           |
| Database   | MongoDB, Mongoose             |
| Routing    | React Router DOM v6           |
| DataGrid   | MUI X DataGrid                |

---

## ⚙️ Setup Instructions (Step-by-Step)

### Prerequisites

Make sure you have installed:
- ✅ [Node.js](https://nodejs.org/) (v16 or later)
- ✅ [MongoDB](https://www.mongodb.com/try/download/community) (local) OR use [MongoDB Atlas](https://www.mongodb.com/atlas) (free cloud)
- ✅ A terminal / command prompt

---

### 🔧 Step 1 — Set Up the Backend

```bash
# 1. Open terminal and navigate to backend folder
cd book-search-app/backend

# 2. Install all dependencies
npm install

# 3. Open the .env file and set your MongoDB URI
# For local MongoDB (default):
#   MONGO_URI=mongodb://localhost:27017/bookdb
# For MongoDB Atlas:
#   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/bookdb

# 4. Start the backend server
npm run dev      ← (uses nodemon, auto-restarts on changes)
# OR
npm start        ← (regular start)
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: localhost
```

---

### 🎨 Step 2 — Seed the Database with Dummy Data

Open your browser and visit:
```
http://localhost:5000/api/seed
```

You should see:
```json
{ "success": true, "message": "✅ Database seeded with 10 books!" }
```

---

### 💻 Step 3 — Set Up the Frontend

```bash
# 1. Open a NEW terminal and navigate to frontend folder
cd book-search-app/frontend

# 2. Install all dependencies
npm install

# 3. Start the React development server
npm start
```

The app will open automatically at:
```
http://localhost:3000
```

---

## 🔌 API Endpoints Reference

| Method | Endpoint                        | Description           |
|--------|---------------------------------|-----------------------|
| GET    | `/api/books`                    | Get all books         |
| GET    | `/api/books/search?query=value` | Search by title/author|
| POST   | `/api/books`                    | Add a new book        |
| PUT    | `/api/books/:id`                | Update a book         |
| DELETE | `/api/books/:id`                | Delete a book         |
| GET    | `/api/seed`                     | Add dummy data        |

### Example Request Body (POST/PUT)
```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "category": "Programming",
  "publishedYear": 2008,
  "price": 799
}
```

---

## 📦 MongoDB Schema

```js
Book {
  title:         String  (required)
  author:        String  (required)
  category:      String
  publishedYear: Number
  price:         Number
  createdAt:     Date    (auto)
  updatedAt:     Date    (auto)
}
```

---

## 🎯 Features

- 📋 **DataGrid Table** — View all books with pagination
- 🔍 **Real-time Search** — Filter by title or author instantly
- ➕ **Add Book** — Form with validation
- ✏️ **Edit Book** — Pre-filled form with existing data
- 🗑️ **Delete Book** — With confirmation dialog
- ⏳ **Loading States** — Spinner while fetching data
- ❌ **Error Handling** — User-friendly error messages
- 📱 **Responsive** — Works on desktop and mobile

---

## ❓ Viva Questions & Answers

**Q: What is MVC pattern?**
A: MVC = Model-View-Controller. Model (Book.js) handles data, Controller (bookController.js) handles logic, Routes act as the entry point. In our project the React frontend is the View.

**Q: What is Mongoose?**
A: Mongoose is an ODM (Object Data Modeling) library for MongoDB. It lets us define schemas and interact with MongoDB using JavaScript objects.

**Q: What is CORS?**
A: CORS = Cross-Origin Resource Sharing. It's a security feature. We use the `cors` package so our React app (port 3000) can call our Express API (port 5000).

**Q: What is dotenv?**
A: `dotenv` loads variables from a `.env` file into `process.env`. It keeps sensitive data (like DB passwords) out of source code.

**Q: Why use `async/await`?**
A: MongoDB operations take time (they're asynchronous). `async/await` lets us write asynchronous code that reads like synchronous code, making it easier to understand.

**Q: What is the `useEffect` hook used for?**
A: `useEffect` runs side effects in React components. We use it to fetch books from the API when the component first mounts, and to filter books whenever the search query changes.

---

## 🚀 Running Both Servers

You need **two terminals** running simultaneously:

| Terminal | Command                        | URL                    |
|----------|--------------------------------|------------------------|
| Backend  | `cd backend && npm run dev`    | http://localhost:5000  |
| Frontend | `cd frontend && npm start`     | http://localhost:3000  |
