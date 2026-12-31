import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import EditorPage from "./pages/EditorPage";
import DetailPage from "./pages/DetailPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { clearAuth, getUser } from "./utils/auth";

export default function App() {
  const [user, setUser] = useState(() => getUser());

  const handleLogout = () => {
    clearAuth();
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100 bg-light">
        <Navbar user={user} onLogout={handleLogout} />
        <div className="flex-grow-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage user={user} onLogout={handleLogout} />}
            />
            <Route path="/editor" element={<EditorPage />} />
            <Route path="/detail" element={<DetailPage />} />
            <Route
              path="/login"
              element={<LoginPage onLoginSuccess={setUser} />}
            />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}