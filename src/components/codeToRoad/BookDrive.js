const BookDrive = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Book A Drive</h2>
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <form className="card p-4 shadow-lg border-0">
            <h5 className="fw-bold mb-3 text-center">Fill Your Trip Details</h5>

            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <input
                type="email"
                className="form-control"
                name="email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                name="phone"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Travel Date</label>
              <input
                type="date"
                className="form-control"
                name="date"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Number of Passengers
              </label>
              <input
                type="number"
                className="form-control"
                name="passengers"
                min="1"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Additional Notes</label>
              <textarea
                className="form-control"
                name="notes"
                rows="3"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-dark w-100 fw-semibold">
              Submit Booking Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookDrive;
