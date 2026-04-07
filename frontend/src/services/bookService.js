// src/services/bookService.js
// Centralized API service using Axios
// All HTTP calls to the backend are made from here

import axios from "axios";

// Base URL for the backend API
// Change this if your backend runs on a different port
const BASE_URL = "http://localhost:5000/api/books";

// ─────────────────────────────────────────────
// Fetch all books
// ─────────────────────────────────────────────
export const getAllBooks = async () => {
  const response = await axios.get(BASE_URL);
  return response.data; // { success, count, data: [...] }
};

// ─────────────────────────────────────────────
// Search books by query (title or author)
// ─────────────────────────────────────────────
export const searchBooks = async (query) => {
  const response = await axios.get(`${BASE_URL}/search?query=${query}`);
  return response.data;
};

// ─────────────────────────────────────────────
// Add a new book
// ─────────────────────────────────────────────
export const addBook = async (bookData) => {
  const response = await axios.post(BASE_URL, bookData);
  return response.data;
};

// ─────────────────────────────────────────────
// Update an existing book by ID
// ─────────────────────────────────────────────
export const updateBook = async (id, bookData) => {
  const response = await axios.put(`${BASE_URL}/${id}`, bookData);
  return response.data;
};

// ─────────────────────────────────────────────
// Delete a book by ID
// ─────────────────────────────────────────────
export const deleteBook = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};
