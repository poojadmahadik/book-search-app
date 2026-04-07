// src/pages/AddEditBookPage.jsx
// Page for both Adding a new book and Editing an existing book
// The same form is reused for both operations

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  Alert,
  Divider,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";
import { addBook, updateBook, getAllBooks } from "../services/bookService";

// Predefined categories for the dropdown
const CATEGORIES = [
  "Fiction",
  "Non-Fiction",
  "Classic Fiction",
  "Fantasy",
  "Dystopian",
  "Adventure",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Self-Help",
  "Biography",
  "History",
  "Programming",
  "Computer Science",
  "Science",
  "Textbook",
  "Other",
];

const AddEditBookPage = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // If 'id' exists in URL → Edit mode, else → Add mode
  const isEditMode = Boolean(id);

  // ─────────────────────────────────────────────
  // Form State
  // ─────────────────────────────────────────────
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);         // Form submit loading
  const [fetchLoading, setFetchLoading] = useState(false); // Data fetch loading
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form validation errors
  const [formErrors, setFormErrors] = useState({});

  // ─────────────────────────────────────────────
  // If Edit Mode → Fetch existing book data
  // ─────────────────────────────────────────────
  useEffect(() => {
    if (isEditMode) {
      const fetchBook = async () => {
        setFetchLoading(true);
        try {
          // Fetch all books and find the one matching the ID
          const data = await getAllBooks();
          const book = data.data.find((b) => b._id === id);
          if (book) {
            setFormData({
              title: book.title || "",
              author: book.author || "",
              category: book.category || "",
              publishedYear: book.publishedYear || "",
              price: book.price || "",
            });
          } else {
            setError("Book not found!");
          }
        } catch (err) {
          setError("Could not load book data.");
        } finally {
          setFetchLoading(false);
        }
      };
      fetchBook();
    }
  }, [id, isEditMode]);

  // ─────────────────────────────────────────────
  // Handle Input Changes
  // ─────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for the field being typed in
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ─────────────────────────────────────────────
  // Validate Form Before Submitting
  // ─────────────────────────────────────────────
  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = "Title is required";
    if (!formData.author.trim()) errors.author = "Author is required";
    if (formData.publishedYear && (formData.publishedYear < 1000 || formData.publishedYear > new Date().getFullYear())) {
      errors.publishedYear = `Year must be between 1000 and ${new Date().getFullYear()}`;
    }
    if (formData.price && formData.price < 0) {
      errors.price = "Price cannot be negative";
    }
    return errors;
  };

  // ─────────────────────────────────────────────
  // Handle Form Submit
  // ─────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload

    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isEditMode) {
        // Update existing book
        await updateBook(id, formData);
        setSuccess("✅ Book updated successfully!");
      } else {
        // Add new book
        await addBook(formData);
        setSuccess("✅ Book added successfully!");
        // Clear form after adding
        setFormData({ title: "", author: "", category: "", publishedYear: "", price: "" });
      }
      // Redirect to home page after 1.5 seconds
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Show loading while fetching book data in Edit mode
  if (fetchLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading book data...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
      {/* ── Back Button ── */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/")}
        sx={{ mb: 2, color: "#1a237e" }}
      >
        Back to Book List
      </Button>

      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 3,
          border: "1px solid #c5cae9",
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
        }}
      >
        {/* ── Page Title ── */}
        <Typography
          variant="h5"
          sx={{
            fontFamily: "'Georgia', serif",
            color: "#1a237e",
            fontWeight: "bold",
            mb: 0.5,
          }}
        >
          {isEditMode ? "✏️ Edit Book Details" : "➕ Add New Book"}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {isEditMode
            ? "Update the book information below"
            : "Fill in the details to add a new book to the collection"}
        </Typography>

        <Divider sx={{ mb: 3 }} />

        {/* ── Success / Error Alerts ── */}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {/* ── Form ── */}
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2.5}>
            {/* Title - Required */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Book Title *"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={Boolean(formErrors.title)}
                helperText={formErrors.title || "Enter the full title of the book"}
                placeholder="e.g. The Great Gatsby"
              />
            </Grid>

            {/* Author - Required */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Author Name *"
                name="author"
                value={formData.author}
                onChange={handleChange}
                error={Boolean(formErrors.author)}
                helperText={formErrors.author || "Enter the author's full name"}
                placeholder="e.g. F. Scott Fitzgerald"
              />
            </Grid>

            {/* Category - Dropdown */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                helperText="Select the book's genre or category"
              >
                <MenuItem value="">
                  <em>-- Select Category --</em>
                </MenuItem>
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* Published Year */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Published Year"
                name="publishedYear"
                type="number"
                value={formData.publishedYear}
                onChange={handleChange}
                error={Boolean(formErrors.publishedYear)}
                helperText={formErrors.publishedYear || "e.g. 2023"}
                inputProps={{ min: 1000, max: new Date().getFullYear() }}
                placeholder={`e.g. ${new Date().getFullYear()}`}
              />
            </Grid>

            {/* Price */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Price (₹)"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                error={Boolean(formErrors.price)}
                helperText={formErrors.price || "Enter price in Rupees"}
                inputProps={{ min: 0 }}
                placeholder="e.g. 299"
              />
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12} sx={{ mt: 1 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
                disabled={loading}
                fullWidth
                sx={{
                  bgcolor: "#1a237e",
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: "bold",
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#283593" },
                }}
              >
                {loading
                  ? "Saving..."
                  : isEditMode
                  ? "Update Book"
                  : "Add Book"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddEditBookPage;
