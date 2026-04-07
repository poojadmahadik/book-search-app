// routes/bookRoutes.js
// Defines all the API routes for the Book resource

const express = require("express");
const router = express.Router();

// Import controller functions
const {
  getAllBooks,
  searchBooks,
  addBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// ─────────────────────────────────────────────
// Route Definitions
// Base path: /api/books  (set in server.js)
// ─────────────────────────────────────────────

// GET  /api/books/search?query= → Search books (must be BEFORE /:id routes)
router.get("/search", searchBooks);

// GET  /api/books           → Get all books
router.get("/", getAllBooks);

// POST /api/books           → Add a new book
router.post("/", addBook);

// PUT  /api/books/:id       → Update a book by ID
router.put("/:id", updateBook);

// DELETE /api/books/:id     → Delete a book by ID
router.delete("/:id", deleteBook);

module.exports = router;
