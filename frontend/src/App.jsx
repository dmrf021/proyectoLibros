import "./App.css";
import AppBar from "./components/layout/AppBar.jsx";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        margin: 0,
        padding: 0,
      }}
    >
      <AppBar />
      <div
        style={{
          flex: 1,
          background: "#0f2740ff",
          padding: "0 px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            color: "#fff",
            textAlign: "center",
            margin: 0,
            fontWeight: 500,
          }}
        >
          Librería Digital
        </h1>
      </div>
    </div>
  );
}

export default App;
