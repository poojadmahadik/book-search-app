// src/App.jsx
// Root component - sets up routing between pages

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider, CssBaseline, Box } from "@mui/material";
import Navbar from "./components/Navbar";
import BookListPage from "./pages/BookListPage";
import AddEditBookPage from "./pages/AddEditBookPage";

// ─────────────────────────────────────────────
// Custom MUI Theme
// ─────────────────────────────────────────────
const theme = createTheme({
  palette: {
    primary: {
      main: "#1a237e", // Dark navy blue
    },
    secondary: {
      main: "#ffd54f", // Amber yellow
    },
    background: {
      default: "#f0f2f8", // Light blue-grey background
    },
  },
  typography: {
    fontFamily: "'Segoe UI', Arial, sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none", // Disable ALL CAPS on buttons
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaseline resets default browser styles */}
      <CssBaseline />
      <Router>
        {/* Navbar appears on every page */}
        <Navbar />

        {/* Main page content area */}
        <Box
          sx={{
            minHeight: "calc(100vh - 64px)", // Full height minus navbar
            bgcolor: "background.default",
            pt: 3,
            pb: 5,
          }}
        >
          <Routes>
            {/* Home Page - shows list of all books */}
            <Route path="/" element={<BookListPage />} />

            {/* Add Book Page */}
            <Route path="/add" element={<AddEditBookPage />} />

            {/* Edit Book Page - :id is the book's MongoDB _id */}
            <Route path="/edit/:id" element={<AddEditBookPage />} />
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
