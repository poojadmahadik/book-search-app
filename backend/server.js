// server.js
// Main entry point for the Express backend server

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────

// Allow Cross-Origin requests from the React frontend
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// ─────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────

// Mount book routes under /api/books
app.use("/api/books", require("./routes/bookRoutes"));

// Root route - just to confirm server is running
app.get("/", (req, res) => {
  res.json({ message: "📚 Book Search API is running!" });
});

// ─────────────────────────────────────────────
// Seed Route - Adds dummy data (for testing)
// Visit: GET /api/seed
// ─────────────────────────────────────────────
const Book = require("./models/Book");

app.get("/api/seed", async (req, res) => {
  try {
    // Clear existing data
    await Book.deleteMany({});

    // Insert dummy books
    const dummyBooks = [
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Classic Fiction", publishedYear: 1925, price: 299 },
      { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", publishedYear: 1960, price: 349 },
      { title: "1984", author: "George Orwell", category: "Dystopian", publishedYear: 1949, price: 279 },
      { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", category: "Fantasy", publishedYear: 1997, price: 499 },
      { title: "The Alchemist", author: "Paulo Coelho", category: "Adventure", publishedYear: 1988, price: 249 },
      { title: "Clean Code", author: "Robert C. Martin", category: "Programming", publishedYear: 2008, price: 799 },
      { title: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Computer Science", publishedYear: 2009, price: 1299 },
      { title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Programming", publishedYear: 1999, price: 749 },
      { title: "Atomic Habits", author: "James Clear", category: "Self-Help", publishedYear: 2018, price: 399 },
      { title: "Sapiens", author: "Yuval Noah Harari", category: "History", publishedYear: 2011, price: 449 },
    ];

    await Book.insertMany(dummyBooks);

    res.status(200).json({
      success: true,
      message: `✅ Database seeded with ${dummyBooks.length} books!`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
