const PageNotFound = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light text-center p-3">
      <img
        src="https://media.giphy.com/media/UHAYP0FxJOmFBuOiC2/giphy.gif"
        alt="404 Not Found"
        className="img-fluid mb-4"
        style={{ maxWidth: "300px" }}
      />

      <h1 className="fw-bold display-5 text-danger">404</h1>
      <h3 className="mb-3 fw-semibold">Page Not Found</h3>
      <p className="text-muted mb-4">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>

      <a href="/" className="btn btn-dark px-4 py-2 rounded-pill fw-semibold">
        Go Back Home
      </a>
    </div>
  );
};

export default PageNotFound;
