// src/components/BookTable.jsx
// DataGrid table component to display all books

import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Chip, IconButton, Tooltip, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

const BookTable = ({ books, onDelete, loading }) => {
  const navigate = useNavigate();

  // ─────────────────────────────────────────────
  // Define table columns
  // ─────────────────────────────────────────────
  const columns = [
    {
      field: "id",
      headerName: "#",
      width: 60,
         align: "center",
      headerAlign: "center",
      // Show row number instead of MongoDB ID
      renderCell: (params) =>
        params.api.getRowIndexRelativeToVisibleRows(params.id) + 1,
    },
    {
      field: "title",
      headerName: "Book Title",
      flex: 1.5,
      minWidth: 180,
         align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Typography
          sx={{ fontWeight: 600, color: "#1a237e", fontSize: "0.9rem" }}
        >
          {params.value}
        </Typography>
      ),
    },
    {
      field: "author",
      headerName: "Author",
      flex: 1,
      minWidth: 140,
         align: "center",
      headerAlign: "center",
    },
    {
      field: "category",
      headerName: "Category",
      flex: 1,
      minWidth: 130,
         align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Chip
          label={params.value || "Uncategorized"}
          size="small"
          sx={{
            bgcolor: "#e8eaf6",
            color: "#1a237e",
            fontWeight: 500,
            fontSize: "0.75rem",
          }}
        />
      ),
    },
    {
      field: "publishedYear",
      headerName: "Year",
      width: 90,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "price",
      headerName: "Price (₹)",
      width: 100,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <Typography sx={{ color: "#2e7d32", fontWeight: 600 }}>
          ₹{params.value ?? 0}
        </Typography>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      align: "center",
      headerAlign: "center",
      sortable: false,
      renderCell: (params) => (
        <Box>
          {/* Edit Button */}
          <Tooltip title="Edit Book">
            <IconButton
              size="small"
              onClick={() => navigate(`/edit/${params.row._id}`)}
              sx={{ color: "#1565c0", "&:hover": { bgcolor: "#e3f2fd" } }}
            >
              {/* <EditIcon fontSize="small" /> */}
            </IconButton>
          </Tooltip>

          {/* Delete Button */}
          <Tooltip title="Delete Book">
            <IconButton
              size="small"
              onClick={() => onDelete(params.row._id)}
              sx={{ color: "#c62828", "&:hover": { bgcolor: "#ffebee" } }}
            >
              {/* <DeleteIcon fontSize="small" /> */}
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  // Map books array to rows (DataGrid needs an 'id' field)
  const rows = books.map((book) => ({
    id: book._id,   // DataGrid requires 'id'
    _id: book._id,  // Keep _id for API calls
    title: book.title,
    author: book.author,
    category: book.category,
    publishedYear: book.publishedYear,
    price: book.price,
  }));

  return (
    <Box sx={{ width: "100%", bgcolor: "#fff", borderRadius: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
        }}
        pageSizeOptions={[5, 10, 25]}
        disableRowSelectionOnClick
        autoHeight
        sx={{
          border: "none",
          borderRadius: 2,
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#1a237e",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "0.85rem",
          },
          "& .MuiDataGrid-columnHeader": {
            backgroundColor: "#1a237e",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            color: "#fff",
            fontWeight: "bold",
          },
          "& .MuiDataGrid-sortIcon": { color: "#ffd54f" },
          "& .MuiDataGrid-menuIconButton": { color: "#fff" },
          "& .MuiDataGrid-row:hover": { bgcolor: "#f0f4ff" },
          "& .MuiDataGrid-row:nth-of-type(even)": { bgcolor: "#fafbff" },
          "& .MuiDataGrid-cell": { borderColor: "#e8eaf6" },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "2px solid #e8eaf6",
            bgcolor: "#f8f9ff",
          },
        }}
        slots={{
          // Custom empty state message
          noRowsOverlay: () => (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: 1,
                color: "#999",
              }}
            >
              <Typography fontSize="2rem">📭</Typography>
              <Typography>No books found</Typography>
            </Box>
          ),
        }}
      />
    </Box>
  );
};

export default BookTable;
