import { Link } from "react-router-dom";

import { useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 py-3 sticky-top">
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand fs-3 fw-bold" to="/">
          CodeToRoad
        </Link>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2 align-items-lg-center">
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/" ? "active fw-bold text-warning" : ""
                }`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/story"
                    ? "active fw-bold text-warning"
                    : ""
                }`}
                to="/story"
              >
                Story
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/reviews"
                    ? "active fw-bold text-warning"
                    : ""
                }`}
                to="/reviews"
              >
                Reviews
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/services"
                    ? "active fw-bold text-warning"
                    : ""
                }`}
                to="/services"
              >
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/destinations"
                    ? "active fw-bold text-warning"
                    : ""
                }`}
                to="/destinations"
              >
                Destinations
              </Link>
            </li>

            {/* Book A Drive Button */}
            <li className="nav-item">
              <Link
                className="btn btn-light fw-semibold px-3 py-2 rounded"
                to="/bookDrive"
              >
                Book A Drive
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
