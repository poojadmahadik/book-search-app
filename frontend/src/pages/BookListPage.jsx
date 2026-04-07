// src/pages/BookListPage.jsx
// Main page - shows all books with clean library UI + backend connected

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBooks, deleteBook } from "../services/bookService";

// ── Helper: truncate long text ──
const truncate = (str, n) => str && str.length > n ? str.slice(0, n) + "…" : str;

// ── Subject chip colors ──
const subjectColor = (subject) => {
  const map = {
    MATHEMATICS:      { bg: "#eff6ff", text: "#2563eb" },
    PHYSICS:          { bg: "#f0fdf4", text: "#16a34a" },
    MECHANICAL:       { bg: "#fff7ed", text: "#ea580c" },
    "COMPUTER SCIENCE": { bg: "#fdf4ff", text: "#9333ea" },
    CHEMISTRY:        { bg: "#fefce8", text: "#ca8a04" },
    HISTORY:          { bg: "#fff1f2", text: "#e11d48" },
  };
  return map[subject?.toUpperCase()] || { bg: "#f3f4f6", text: "#555" };
};

// ══════════════════════════════════════════════
// Confirm Delete Modal
// ══════════════════════════════════════════════
const DeleteModal = ({ onConfirm, onCancel }) => (
  <div style={modalStyles.overlay}>
    <div style={modalStyles.box}>
      <h2 style={modalStyles.title}>⚠️ Confirm Delete</h2>
      <p style={{ color: "#555", fontSize: 14, lineHeight: 1.6, margin: "0 0 22px" }}>
        Are you sure you want to delete this book?{" "}
        <strong>This action cannot be undone.</strong>
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <button style={btnStyles.cancel} onClick={onCancel}>Cancel</button>
        <button style={{ ...btnStyles.primary, background: "#dc2626" }} onClick={onConfirm}>
          Yes, Delete
        </button>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════
const BookListPage = () => {
  const navigate = useNavigate();

  // ── State ──
  const [books, setBooks]               = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchQuery, setSearchQuery]   = useState("");
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");
  const [toast, setToast]               = useState({ show: false, message: "", type: "success" });
  const [deleteId, setDeleteId]         = useState(null);
  const [density, setDensity]           = useState("normal");  // normal | compact
  const [showFilters, setShowFilters]   = useState(false);
  const [filterCategory, setFilterCategory] = useState("ALL");

  // ── Flash toast message ──
  const flash = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  };

  // ── Fetch all books from backend ──
  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllBooks();
      setBooks(data.data);
      setFilteredBooks(data.data);
    } catch (err) {
      setError("❌ Could not connect to server. Make sure the backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  // ── Real-time search + filter ──
  useEffect(() => {
    let result = books;

    // Filter by category
    if (filterCategory !== "ALL") {
      result = result.filter(b =>
        b.category?.toUpperCase() === filterCategory.toUpperCase()
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b =>
        b.title?.toLowerCase().includes(q) ||
        b.author?.toLowerCase().includes(q)
      );
    }

    setFilteredBooks(result);
  }, [searchQuery, books, filterCategory]);

  // ── Unique categories for filter dropdown ──
  const categories = ["ALL", ...new Set(books.map(b => b.category?.toUpperCase()).filter(Boolean))];

  // ── Delete handler ──
  const handleDelete = async () => {
    try {
      await deleteBook(deleteId);
      const updated = books.filter((b) => b._id !== deleteId);
      setBooks(updated);
      flash("✅ Book deleted successfully!");
    } catch (err) {
      flash("❌ Failed to delete book.", "error");
    } finally {
      setDeleteId(null);
    }
  };

  // ── Export to CSV ──
  const handleExport = () => {
    const headers = ["S.N.", "Title", "Author", "Category", "Published Year", "Price"];
    const rows = filteredBooks.map((b, i) =>
      [i + 1, b.title, b.author, b.category, b.publishedYear, b.price].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    a.download = "books.csv";
    a.click();
    flash("📥 Exported successfully!");
  };

  const rowH = density === "compact" ? 38 : 52;

  // ══════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════
  return (
    <div style={s.page}>
      {/* Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{transform:translateY(14px);opacity:0} to{transform:translateY(0);opacity:1} }
        .tr-hover:hover td { background: #f5f7ff !important; }
        input:focus, select:focus { border-color: #2563eb !important; background: #fff !important; box-shadow: 0 0 0 3px rgba(37,99,235,0.08); }
        .icon-btn:hover { opacity: 0.8; }
        .row-edit:hover  { background: #eff6ff !important; color: #1d4ed8 !important; }
        .row-del:hover   { background: #fff1f1 !important; color: #b91c1c !important; }
        .refresh-btn:hover { background: #f0f4ff !important; }
        .new-btn:hover { background: #1d4ed8 !important; }
        .export-btn:hover { background: #f4f6fb !important; }
      `}</style>

      {/* ── TOAST NOTIFICATION ── */}
      {toast.show && (
        <div style={{
          ...s.toast,
          background: toast.type === "error" ? "#dc2626" : "#16a34a",
        }}>
          {toast.message}
        </div>
      )}

      {/* ── TOP HEADER ── */}
      <div style={s.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* <span style={{ fontSize: 22 }}>📚</span> */}
          <span style={s.headerTitle}>Book Lists</span>
          <span style={s.countBadge}>{books.length} books</span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            className="refresh-btn"
            style={s.refreshBtn}
            onClick={fetchBooks}
            disabled={loading}
          >
            {loading ? "⟳ Loading..." : "⟳ Refresh"}
          </button>
          <button
            className="new-btn"
            style={s.newBtn}
            onClick={() => navigate("/add")}
          >
            + New
          </button>
        </div>
      </div>

      {/* ── ERROR BANNER ── */}
      {error && (
        <div style={s.errorBanner}>
          {error}
          <button onClick={() => setError("")} style={{ background: "none", border: "none", color: "#991b1b", cursor: "pointer", fontWeight: 700, fontSize: 16 }}>×</button>
        </div>
      )}

      {/* ── MAIN CARD ── */}
      <div style={s.card}>

        {/* Search + Export row */}
        <div style={s.toolbar}>
          <div style={s.searchWrap}>
            <span style={s.searchIcon}>🔍</span>
            <input
              style={s.searchInput}
              placeholder="Search books by title, author, category..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#aaa", fontSize: 16 }}
              >×</button>
            )}
          </div>
          <button className="export-btn" style={s.exportBtn} onClick={handleExport}>
            ⬇ Export
          </button>
        </div>

        {/* Toolbar row: COLUMNS | FILTERS | DENSITY | EXPORT */}
        <div style={s.toolRow}>
          <button style={s.toolBtn} onClick={() => setShowFilters(p => !p)}>
            ⚡ FILTERS {showFilters ? "▲" : "▼"}
          </button>
          <div style={s.toolDivider} />
          <button
            style={s.toolBtn}
            onClick={() => setDensity(p => p === "normal" ? "compact" : "normal")}
          >
            ☰ DENSITY ({density.toUpperCase()})
          </button>
          <div style={s.toolDivider} />
          <button style={s.toolBtn} onClick={handleExport}>⬇ EXPORT</button>

          {/* Results count on right */}
          <span style={{ marginLeft: "auto", fontSize: 12, color: "#aaa", fontWeight: 500 }}>
            {filteredBooks.length} of {books.length} results
            {searchQuery && <span style={{ color: "#2563eb" }}> · "{searchQuery}"</span>}
          </span>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div style={s.filterRow}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: "#777" }}>Filter by Category:</span>
            <select
              style={s.filterSelect}
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
            >
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
            <button
              style={{ ...s.exportBtn, fontSize: 12, padding: "5px 12px" }}
              onClick={() => { setFilterCategory("ALL"); setSearchQuery(""); }}
            >
              ✕ Clear
            </button>
          </div>
        )}

        {/* ── TABLE ── */}
        <div style={{ overflowX: "auto" }}>
          <table style={s.table}>
            <thead>
              <tr>
                {["S.N.", "BOOK TITLE", "AUTHOR", "CATEGORY", "YEAR", "PRICE (₹)", "ACTIONS"].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                // Loading skeleton rows
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(7)].map((_, j) => (
                      <td key={j} style={{ ...s.td, height: rowH }}>
                        <div style={{ height: 14, background: "#f0f2f8", borderRadius: 4, animation: "fadeIn 1s infinite alternate", width: j === 1 ? "80%" : "60%" }} />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filteredBooks.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: "56px 0", color: "#bbb", fontSize: 14 }}>
                    <div style={{ fontSize: 36, marginBottom: 10 }}>📭</div>
                    {searchQuery ? `No books found for "${searchQuery}"` : "No books in the library yet."}
                    <br />
                    <button
                      onClick={() => navigate("/add")}
                      style={{ ...s.newBtn, marginTop: 14, display: "inline-flex" }}
                    >
                      + Add First Book
                    </button>
                  </td>
                </tr>
              ) : filteredBooks.map((book, i) => (
                <tr key={book._id} className="tr-hover" style={{ transition: "background 0.1s" }}>
                  <td style={{ ...s.td, ...s.tdSn, height: rowH }}>{i + 1}</td>
                  <td style={{ ...s.td, height: rowH }}>
                    <span
                      style={{ fontWeight: 600, color: "#1a1a2e", cursor: "pointer" }}
                      title={book.title}
                    >
                      {truncate(book.title, 28)}
                    </span>
                  </td>
                  <td style={{ ...s.td, height: rowH, color: "#555" }}>
                    {truncate(book.author, 22)}
                  </td>
                  <td style={{ ...s.td, height: rowH }}>
                    <span style={{
                      display: "inline-block",
                      padding: "2px 10px",
                      borderRadius: 20,
                      fontSize: 11.5,
                      fontWeight: 600,
                      ...subjectColor(book.category),
                    }}>
                      {book.category || "—"}
                    </span>
                  </td>
                  <td style={{ ...s.td, height: rowH, color: "#888", textAlign: "center" }}>
                    {book.publishedYear || "—"}
                  </td>
                  <td style={{ ...s.td, height: rowH, textAlign: "center", color: "#16a34a", fontWeight: 700 }}>
                    ₹{book.price ?? 0}
                  </td>
                  <td style={{ ...s.td, height: rowH }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        className="row-edit"
                        style={s.editBtn}
                        onClick={() => navigate(`/edit/${book._id}`)}
                      >
                        Edit
                      </button>
                      <button
                        className="row-del"
                        style={s.delBtn}
                        onClick={() => setDeleteId(book._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── TABLE FOOTER ── */}
        <div style={s.tableFooter}>
          <span>Showing <strong>{filteredBooks.length}</strong> of <strong>{books.length}</strong> books</span>
          <span style={{ color: "#c5cae9" }}> BookShelf Manager</span>
        </div>

      </div>{/* end card */}

      {/* ── DELETE CONFIRM MODAL ── */}
      {deleteId && (
        <DeleteModal
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

    </div>
  );
};

// ══════════════════════════════════════════════
// STYLES
// ══════════════════════════════════════════════
const s = {
  page: {
    fontFamily: "'Outfit', 'Segoe UI', sans-serif",
    background: "#f4f6fb",
    minHeight: "100vh",
    paddingBottom: 48,
  },
  toast: {
    position: "fixed", top: 18, right: 24,
    color: "#fff", borderRadius: 8, padding: "10px 20px",
    fontSize: 13.5, fontWeight: 600, zIndex: 2000,
    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    animation: "slideUp 0.2s ease",
  },
  header: {
    background: "#fff",
    borderBottom: "1px solid #e8eaf0",
    padding: "0 28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 56,
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#1a1a2e",
    letterSpacing: 0.2,
  },
  countBadge: {
    background: "#eff6ff",
    color: "#2563eb",
    fontSize: 11.5,
    fontWeight: 700,
    borderRadius: 20,
    padding: "2px 10px",
  },
  refreshBtn: {
    background: "#fff",
    border: "1.5px solid #e0e4ef",
    borderRadius: 7,
    padding: "7px 14px",
    fontWeight: 500,
    fontSize: 13,
    cursor: "pointer",
    color: "#555",
    fontFamily: "'Outfit', sans-serif",
    transition: "background 0.15s",
  },
  newBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 7,
    padding: "8px 20px",
    fontWeight: 700,
    fontSize: 13.5,
    cursor: "pointer",
    fontFamily: "'Outfit', sans-serif",
    transition: "background 0.15s",
  },
  errorBanner: {
    background: "#fff1f1",
    border: "1px solid #fca5a5",
    color: "#991b1b",
    padding: "10px 24px",
    fontSize: 13.5,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  card: {
    margin: "22px 24px 0",
    background: "#fff",
    borderRadius: 10,
    border: "1px solid #e8eaf0",
    boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
    overflow: "hidden",
  },
  toolbar: {
    padding: "14px 18px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    borderBottom: "1px solid #f0f0f4",
    flexWrap: "wrap",
  },
  searchWrap: { position: "relative", flex: 1, maxWidth: 440 },
  searchIcon: {
    position: "absolute", left: 10, top: "50%",
    transform: "translateY(-50%)", fontSize: 14, color: "#aaa",
  },
  searchInput: {
    width: "100%",
    padding: "8px 34px 8px 32px",
    border: "1.5px solid #e0e4ef",
    borderRadius: 8,
    fontSize: 13.5,
    color: "#222",
    background: "#f9faff",
    outline: "none",
    fontFamily: "'Outfit', sans-serif",
    boxSizing: "border-box",
    transition: "border-color 0.15s, box-shadow 0.15s",
  },
  exportBtn: {
    background: "#fff",
    border: "1.5px solid #e0e4ef",
    borderRadius: 7,
    padding: "7px 14px",
    fontWeight: 500,
    fontSize: 13,
    cursor: "pointer",
    color: "#444",
    fontFamily: "'Outfit', sans-serif",
    transition: "background 0.15s",
    whiteSpace: "nowrap",
  },
  toolRow: {
    padding: "10px 18px",
    display: "flex",
    alignItems: "center",
    gap: 4,
    borderBottom: "1px solid #f0f0f4",
    background: "#fafbff",
    flexWrap: "wrap",
  },
  toolBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12,
    fontWeight: 700,
    color: "#666",
    fontFamily: "'Outfit', sans-serif",
    padding: "4px 8px",
    letterSpacing: 0.3,
    borderRadius: 5,
    transition: "background 0.1s",
  },
  toolDivider: {
    width: 1, height: 16, background: "#e0e4ef", margin: "0 4px",
  },
  filterRow: {
    padding: "11px 18px",
    display: "flex",
    gap: 12,
    borderBottom: "1px solid #f0f0f4",
    background: "#f7f8fd",
    alignItems: "center",
    flexWrap: "wrap",
  },
  filterSelect: {
    padding: "6px 10px",
    border: "1.5px solid #e0e4ef",
    borderRadius: 7,
    fontSize: 13,
    color: "#333",
    background: "#fff",
    fontFamily: "'Outfit', sans-serif",
    cursor: "pointer",
    outline: "none",
    transition: "border-color 0.15s",
  },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: {
    background: "#f8f9fd",
    color: "#888",
    fontWeight: 700,
    fontSize: 11,
    letterSpacing: 0.7,
    textTransform: "uppercase",
    padding: "11px 14px",
    borderBottom: "2px solid #eaecf4",
    textAlign: "left",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "0 14px",
    borderBottom: "1px solid #f2f3f8",
    color: "#2d2d3a",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
  },
  tdSn: { color: "#bbb", fontWeight: 500, fontSize: 12.5, width: 50 },
  editBtn: {
    background: "none",
    border: "1.5px solid #bfdbfe",
    color: "#2563eb",
    borderRadius: 6,
    padding: "4px 12px",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 500,
    transition: "all 0.13s",
  },
  delBtn: {
    background: "none",
    border: "1.5px solid #fecaca",
    color: "#dc2626",
    borderRadius: 6,
    padding: "4px 12px",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 500,
    transition: "all 0.13s",
  },
  tableFooter: {
    padding: "12px 18px",
    borderTop: "1px solid #f0f0f4",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#aaa",
    fontSize: 12.5,
    background: "#fafbff",
  },
};

// ── Modal styles ──
const modalStyles = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000, animation: "fadeIn 0.15s ease",
  },
  box: {
    background: "#fff", borderRadius: 10,
    padding: "28px 32px", minWidth: 400, maxWidth: 480,
    boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
    animation: "slideUp 0.2s ease",
  },
  title: {
    margin: "0 0 14px",
    fontSize: 18, fontWeight: 700,
    color: "#1a1a2e",
    fontFamily: "'Outfit', sans-serif",
  },
};

const btnStyles = {
  primary: {
    background: "#2563eb", color: "#fff", border: "none",
    borderRadius: 8, padding: "10px 0", fontSize: 14.5,
    fontWeight: 600, cursor: "pointer", width: "100%",
    fontFamily: "'Outfit', sans-serif",
  },
  cancel: {
    background: "#f0f2f8", color: "#555", border: "none",
    borderRadius: 8, padding: "10px 0", fontSize: 14,
    fontWeight: 500, cursor: "pointer", width: "100%",
    fontFamily: "'Outfit', sans-serif",
  },
};

export default BookListPage;
