import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active text-primary fw-bold" : "nav-link";

  const handleLogoutClick = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white mb-4 shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          ImageCrop
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/" end>
                Beranda
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/editor">
                Ruang Kerja
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/detail">
                Detail Gambar
              </NavLink>
            </li>

            {user ? (
              <>
                <li className="nav-item">
                  <span className="badge bg-light text-dark border px-3 py-2">
                    Halo, {user.nama}
                  </span>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    onClick={handleLogoutClick}
                    className="btn btn-sm btn-outline-danger fw-bold"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item">
                  <Link
                    className="btn btn-sm btn-primary fw-bold px-3"
                    to="/register"
                  >
                    Daftar
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}