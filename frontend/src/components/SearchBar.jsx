// src/components/SearchBar.jsx
// Search input component with real-time filtering

import React from "react";
import { TextField, InputAdornment, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import IconButton from "@mui/material/IconButton";

const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="🔍  Search by title or author..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          // Search icon on the left
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#1a237e" }} />
            </InputAdornment>
          ),
          // Clear button on the right (only shows when there is text)
          endAdornment: searchQuery && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => onSearchChange("")}>
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
            backgroundColor: "#f8f9ff",
            "&:hover fieldset": { borderColor: "#1a237e" },
            "&.Mui-focused fieldset": { borderColor: "#1a237e" },
          },
        }}
      />
      {/* Show live search feedback */}
      {searchQuery && (
        <Box sx={{ mt: 0.5, ml: 1, color: "#666", fontSize: "0.8rem" }}>
          Searching for: <strong>"{searchQuery}"</strong>
        </Box>
      )}
    </Box>
  );
};

export default SearchBar;
