// src/pages/BookDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, CircularProgress, Paper } from "@mui/material";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await window.fetch(
          `https://openlibrary.org/works/${id}.json`
        );
        const data = await response.json();
        setBook(data);
      } catch (err) {
        globalThis.console.error("Error fetching book details:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!book) {
    return (
      <Typography variant="h6" align="center" mt={4}>
        Libro no encontrado.
      </Typography>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Paper sx={{ p: 3, backgroundColor: "#f8f4e3" }}>
        <Typography variant="h4" gutterBottom color="#5a3e1b">
          {book.title}
        </Typography>

        {book.covers && (
          <img
            src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
            alt={book.title}
            style={{
              width: "200px",
              borderRadius: "8px",
              marginBottom: "16px",
            }}
          />
        )}

        <Typography variant="body1" color="text.secondary">
          {book.description
            ? typeof book.description === "string"
              ? book.description
              : book.description.value
            : "Sin descripción disponible."}
        </Typography>
      </Paper>
    </Box>
  );
}
