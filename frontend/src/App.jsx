import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppBar from "./components/layout/AppBar.jsx";
import BookDetail from "./pages/BookDetail.jsx";

function Home() {
  return (
    <div
      style={{
        flex: 1,
        width: "100%",
        minHeight: "calc(100vh - 64px)", // deja espacio para la AppBar (altura estándar MUI)
        boxSizing: "border-box",
        background: "#f8f4e3",
        padding: "clamp(16px, 4vw, 32px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            color: "#5a3e1b",
            textAlign: "center",
            margin: 0,
            width: "100%",
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            lineHeight: 1.2,
            fontFamily: "'Merriweather', serif",
          }}
        >
          Librería Digital
        </h1>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          margin: 0,
          padding: 0,
          overflowX: "hidden", // evita scroll horizontal
        }}
      >
        <AppBar />
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book/:id" element={<BookDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
