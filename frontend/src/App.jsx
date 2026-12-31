import { useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import { clearAuth, getUser } from "./utils/auth";

const EditorPage = lazy(() => import("./pages/EditorPage"));
const DetailPage = lazy(() => import("./pages/DetailPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));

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
          <Suspense
            fallback={
              <div className="container text-center py-5 text-muted">
                Memuat halaman...
              </div>
            }
          >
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
          </Suspense>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}