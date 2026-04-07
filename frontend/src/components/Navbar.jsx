// src/components/Navbar.jsx
// Top navigation bar component

import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "linear-gradient(135deg, #1a237e 0%, #283593 100%)",
        borderBottom: "3px solid #ffd54f",
      }}
    >
      <Toolbar>
        {/* App Logo & Title */}
        {/* <MenuBookIcon sx={{ mr: 1.5, fontSize: 28, color: "#ffd54f" }} /> */}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontFamily: "'Georgia', serif",
            fontWeight: "bold",
            letterSpacing: 1,
            color: "#ffffff",
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          Book Search Application

        </Typography>

        {/* Navigation Buttons */}
        <Box sx={{ display: "flex", gap: 1 }}>
          {/* Show "All Books" button when NOT on home page */}
          {location.pathname !== "/" && (
            <Button
              variant="outlined"
              onClick={() => navigate("/")}
              sx={{
                color: "#fff",
                borderColor: "#fff",
                "&:hover": { borderColor: "#ffd54f", color: "#ffd54f" },
              }}
            >
              All Books
            </Button>
          )}

          {/* Show "Add Book" button when NOT on add page */}
          {/* {location.pathname !== "/add" && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate("/add")}
              sx={{
                bgcolor: "#ffd54f",
                color: "#1a237e",
                fontWeight: "bold",
                "&:hover": { bgcolor: "#ffca28" },
              }}
            >
              Add Book
            </Button>
          )} */}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
