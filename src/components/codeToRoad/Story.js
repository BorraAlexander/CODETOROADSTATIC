export default function Story() {
  return (
    <div className="container py-5">
      {/* Our Story Section */}
      <div className="row align-items-center g-4 mb-5">
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Our Story</h2>
          <p className="text-secondary">
            CodeToRoad began with a vision to redefine road travel. What started
            as a small initiative with just a few vehicles has now grown into a
            trusted travel service helping thousands explore destinations safely
            and comfortably. We aim to make every journey memorable through
            premium service, comfort, and reliability.
          </p>
        </div>
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1493238792000-8113da705763"
            alt="Our Story"
            className="img-fluid rounded shadow"
          />
        </div>
      </div>

      {/* Success Section */}
      <section className="py-5 bg-light rounded mb-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Success</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <h3 className="text-warning">10,000+</h3>
              <p className="fw-semibold">Successful Trips</p>
            </div>
            <div className="col-md-4">
              <h3 className="text-warning">4.9⭐</h3>
              <p className="fw-semibold">Customer Ratings</p>
            </div>
            <div className="col-md-4">
              <h3 className="text-warning">500+</h3>
              <p className="fw-semibold">Trusted Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Aspects Section */}
      <section className="mb-5">
        <h2 className="fw-bold mb-4 text-center">Key Aspects</h2>
        <div className="row g-4">
          <div className="col-md-4 text-center">
            <i className="fas fa-shield-alt fs-1 text-warning mb-3"></i>
            <h5>Safety First</h5>
            <p className="text-secondary">
              We ensure professional drivers and well-maintained vehicles.
            </p>
          </div>
          <div className="col-md-4 text-center">
            <i className="fas fa-route fs-1 text-warning mb-3"></i>
            <h5>Wide Coverage</h5>
            <p className="text-secondary">
              Travel to top destinations across India with ease.
            </p>
          </div>
          <div className="col-md-4 text-center">
            <i className="fas fa-handshake fs-1 text-warning mb-3"></i>
            <h5>Affordable Pricing</h5>
            <p className="text-secondary">
              Enjoy premium services at budget-friendly rates.
            </p>
          </div>
        </div>
      </section>

    

      {/* Letter Section */}
      <section className="mb-5 p-4 border rounded">
        <h2 className="fw-bold mb-3">A Letter From Our Founder</h2>
        <p className="text-secondary">
          Dear Travelers,
          <br />
          <br />
          At CodeToRoad, we believe travel is more than just reaching a
          destination — it's about the experiences, the comfort, and the
          memories made along the way. Our mission has always been to provide
          journeys that feel safe, premium, and joyful.
          <br />
          <br />
          We thank you for trusting us with your journeys and being a part of
          our story.
          <br />
          <strong>— The Founder, CodeToRoad</strong>
        </p>
      </section>
    </div>
  );
}
