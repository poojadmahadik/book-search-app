// models/Book.js
// This defines the MongoDB schema for a Book document using Mongoose

const mongoose = require("mongoose");

// Define the structure (schema) of a Book document
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"], // Validation message
      trim: true, // Removes extra whitespace
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      default: "Uncategorized",
    },
    publishedYear: {
      type: Number,
      min: [1000, "Year must be valid"],
      max: [new Date().getFullYear(), "Year cannot be in the future"],
    },
    price: {
      type: Number,
      min: [0, "Price cannot be negative"],
      default: 0,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// Create and export the Book model
module.exports = mongoose.model("Book", bookSchema);
