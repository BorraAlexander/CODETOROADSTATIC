import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5 border-top">
      <div className="container">
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-md-4">
            <h3 className="fw-bold">CodeToRoad</h3>
            <p className="mt-2 text-secondary">
              Your journey, our drive — premium rides, safe travel, and
              unforgettable destinations.
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3 fs-4">
              <Link to="/" className="text-light">
                <i className="fab fa-facebook"></i>
              </Link>
              <Link to="/" className="text-light">
                <i className="fab fa-instagram"></i>
              </Link>
              <Link to="/" className="text-light">
                <i className="fab fa-twitter"></i>
              </Link>
              <Link to="/" className="text-light">
                <i className="fab fa-youtube"></i>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li>
                <Link to="/" className="text-light text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/story" className="text-light text-decoration-none">
                  Story
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-light text-decoration-none">
                  Reviews
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-light text-decoration-none"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations"
                  className="text-light text-decoration-none"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  to="/bookDrive"
                  className="text-light text-decoration-none"
                >
                  Book A Drive
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-md-4">
            <h5 className="fw-semibold mb-3">Contact Us</h5>
            <ul className="list-unstyled d-flex flex-column gap-3">
              <li className="d-flex align-items-center gap-2">
                <i className="fas fa-map-marker-alt text-warning"></i>
                <span>CodeToRoad HQ, Hyderabad Madhapur, India</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="fas fa-envelope text-warning"></i>
                <span>support@codetoroad.com</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="fas fa-clock text-warning"></i>
                <span>Mon - Sun: 7:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <p className="mb-0 text-secondary">
            © {new Date().getFullYear()} CodeToRoad. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
