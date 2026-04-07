// controllers/bookController.js
// Contains all the business logic for Book CRUD operations

const Book = require("../models/Book");

// ─────────────────────────────────────────────
// @desc    Get ALL books from the database
// @route   GET /api/books
// @access  Public
// ─────────────────────────────────────────────
const getAllBooks = async (req, res) => {
  try {
    // Fetch all books, sorted by newest first
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error: Could not fetch books",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// @desc    Search books by title or author
// @route   GET /api/books/search?query=value
// @access  Public
// ─────────────────────────────────────────────
const searchBooks = async (req, res) => {
  try {
    const { query } = req.query;

    // If no query provided, return empty array
    if (!query) {
      return res.status(200).json({ success: true, count: 0, data: [] });
    }

    // Use MongoDB regex search (case-insensitive) on title and author
    const books = await Book.find({
      $or: [
        { title: { $regex: query, $options: "i" } },   // 'i' = case-insensitive
        { author: { $regex: query, $options: "i" } },
      ],
    });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error: Search failed",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// @desc    Add a new book
// @route   POST /api/books
// @access  Public
// ─────────────────────────────────────────────
const addBook = async (req, res) => {
  try {
    const { title, author, category, publishedYear, price } = req.body;

    // Create a new Book document and save to DB
    const book = await Book.create({
      title,
      author,
      category,
      publishedYear,
      price,
    });

    res.status(201).json({
      success: true,
      message: "Book added successfully!",
      data: book,
    });
  } catch (error) {
    // Handle Mongoose validation errors (e.g., missing required fields)
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    res.status(500).json({
      success: false,
      message: "Server Error: Could not add book",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// @desc    Update an existing book by ID
// @route   PUT /api/books/:id
// @access  Public
// ─────────────────────────────────────────────
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    // Find by ID and update; { new: true } returns the updated document
    const book = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true, // Runs schema validations on update too
    });

    // If no book found with that ID
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully!",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error: Could not update book",
      error: error.message,
    });
  }
};

// ─────────────────────────────────────────────
// @desc    Delete a book by ID
// @route   DELETE /api/books/:id
// @access  Public
// ─────────────────────────────────────────────
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error: Could not delete book",
      error: error.message,
    });
  }
};

// Export all controller functions
module.exports = {
  getAllBooks,
  searchBooks,
  addBook,
  updateBook,
  deleteBook,
};
