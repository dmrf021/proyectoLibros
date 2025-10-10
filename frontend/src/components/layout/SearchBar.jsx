import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  InputBase,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function BookSearch() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length < 3) {
      setBooks([]);
      return;
    }

    setLoading(true);
    try {
      const response = await window.fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(value)}&limit=10`
      );
      const data = await response.json();

      const results = data.docs.map((book) => ({
        key: book.key, // e.g. "/works/OL12345W"
        title: book.title,
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : "https://via.placeholder.com/80x120?text=No+Cover",
      }));

      setBooks(results);
    } catch (err) {
      globalThis.console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectBook = (bookKey) => {
    // The book key looks like "/works/OL12345W" → extract "OL12345W"
    const id = bookKey.split("/").pop();
    navigate(`/book/${id}`);
    setQuery("");
    setBooks([]);
  };

  return (
    <Box sx={{ position: "relative", width: "100%", maxWidth: 400 }}>
      <Paper
        component="form"
        sx={{
          p: "2px 4px",
          display: "flex",
          alignItems: "center",
          width: "100%",
          borderRadius: "8px",
        }}
        onSubmit={(e) => e.preventDefault()}
      >
        <SearchIcon sx={{ ml: 1, mr: 1 }} />
        <InputBase
          placeholder="Buscar libros..."
          value={query}
          onChange={handleSearch}
          sx={{ ml: 1, flex: 1 }}
        />
      </Paper>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
          <CircularProgress size={24} />
        </Box>
      )}

      {books.length > 0 && (
        <List
          sx={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            bgcolor: "background.paper",
            borderRadius: "0 0 8px 8px",
            boxShadow: 3,
            maxHeight: 400,
            overflowY: "auto",
            zIndex: 10,
          }}
        >
          {books.map((book) => (
            <ListItem
              key={book.key}
              onClick={() => handleSelectBook(book.key)}
              sx={{
                cursor: "pointer",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <ListItemAvatar>
                <Avatar
                  variant="square"
                  src={book.cover}
                  alt={book.title}
                  sx={{ width: 40, height: 60, borderRadius: 1 }}
                />
              </ListItemAvatar>
              <ListItemText
                primary={book.title}
                slotProps={{
                  primary: {
                    sx: { color: "black", fontWeight: 500 },
                  },
                }}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
}
