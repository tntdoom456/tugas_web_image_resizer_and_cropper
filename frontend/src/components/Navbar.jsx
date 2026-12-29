import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active text-primary fw-bold" : "nav-link";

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
          <ul className="navbar-nav ms-auto">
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
          </ul>
        </div>
      </div>
    </nav>
  );
}