import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* Hero Carousel */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>

        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active" data-bs-interval="1000">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              className="d-block w-100"
              alt="Destination 1"
              style={{ height: "550px", objectFit: "cover" }}
            />
            <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h3>Beautiful Beaches</h3>
              <p>
                Experience the serene beauty of the world's finest coastlines.
              </p>
              <Link className="btn btn-warning mt-2" to="/book">
                Book Destination
              </Link>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item" data-bs-interval="1000">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
              className="d-block w-100"
              alt="Destination 2"
              style={{ height: "550px", objectFit: "cover" }}
            />
            <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h3>Mountain Adventures</h3>
              <p>Conquer peaks and embrace breathtaking views.</p>
              <Link className="btn btn-warning mt-2" to="/book">
                Book Destination
              </Link>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item" data-bs-interval="1000">
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e"
              className="d-block w-100"
              alt="Destination 3"
              style={{ height: "550px", objectFit: "cover" }}
            />
            <div className="carousel-caption  d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h3>City Escapes</h3>
              <p>Discover vibrant cities filled with culture and energy.</p>
              <Link className="btn btn-warning mt-2" to="/book">
                Book Destination
              </Link>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Highlights Section */}
      <section className="container py-5">
        <h2 className="text-center mb-4 fw-bold">Why Choose CodeToRoad?</h2>
        <div className="row g-4">
          <div className="col-md-4 text-center">
            <i className="fas fa-car fs-1 text-warning mb-3"></i>
            <h5>Premium Rides</h5>
            <p className="text-secondary">
              Travel in comfort and luxury with our top-quality vehicles.
            </p>
          </div>
          <div className="col-md-4 text-center">
            <i className="fas fa-users fs-1 text-warning mb-3"></i>
            <h5>Trusted Drivers</h5>
            <p className="text-secondary">
              Our professional drivers ensure a safe and smooth journey.
            </p>
          </div>
          <div className="col-md-4 text-center">
            <i className="fas fa-map-marked-alt fs-1 text-warning mb-3"></i>
            <h5>Top Destinations</h5>
            <p className="text-secondary">
              Explore the best places curated for unforgettable trips.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container pb-5">
        <h2 className="text-center mb-4 fw-bold">Frequently Asked Questions</h2>
        <div className="accordion" id="faqAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="q1">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#a1"
              >
                How do I book a ride?
              </button>
            </h2>
            <div
              id="a1"
              className="accordion-collapse collapse show"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                You can easily book a ride through our website using the Book A
                Drive page.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="q2">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#a2"
              >
                Are the drivers verified?
              </button>
            </h2>
            <div
              id="a2"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Yes, all our drivers are trained and fully verified for safety.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="q3">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#a3"
              >
                What locations do you cover?
              </button>
            </h2>
            <div
              id="a3"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                We offer travel services to major tourist destinations across
                India.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
