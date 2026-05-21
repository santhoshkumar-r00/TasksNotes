import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import NotesApp from "./NotesApp";
import ToDoApp from "./ToDoApp";

function Index() {
  return (
    <BrowserRouter>
      <div
        id="router-container"
        style={{
          fontFamily: "Arial, sans-serif",
          minHeight: "100vh",
          backgroundColor: "#f4f6f9",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          id="heading"
          style={{
            background: "linear-gradient(to right, #11998e, #38ef7d)",
            color: "white",
            padding: "20px",
            textAlign: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <h1 style={{ margin: 0 }}>MY APP</h1>
        </div>

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            padding: "15px",
            backgroundColor: "white",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <Link
            to="/todoApp"
            style={{
              textDecoration: "none",
              backgroundColor: "#007bff",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            ToDo App
          </Link>

          <Link
            to="/noteApp"
            style={{
              textDecoration: "none",
              backgroundColor: "#28a745",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Notes App
          </Link>
        </nav>

        {/* Main Content */}
        <div
          style={{
            flex: 1,
            padding: "30px",
          }}
        >
          <Routes>
            <Route
              path="/"
              element={
                <h2 style={{ textAlign: "center", color: "#555" }}>
                  Welcome to My App 🚀
                </h2>
              }
            />
            <Route path="/todoApp" element={<ToDoApp />} />
            <Route path="/noteApp" element={<NotesApp />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: "#222",
            color: "white",
            textAlign: "center",
            padding: "15px",
            marginTop: "auto",
          }}
        >
          © 2026 My App
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default Index;