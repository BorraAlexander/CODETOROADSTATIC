const reviewsData = [
  {
    id: 1,
    name: "Amit Sharma",
    title: "Amazing Road Trip!",
    review:
      "The experience with CodeToRoad was truly fantastic. The drive was smooth, and the service was top-notch!",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Priya Verma",
    title: "Highly Recommended",
    review:
      "Very professional drivers and clean cars. I had a great time traveling with my family.",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    title: "Comfortable & Safe",
    review:
      "Safety and comfort were their top priority. The journey felt premium and secure.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=600&q=80",
  },
];
//
const Reviews = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5">Customer Reviews</h2>

      <div className="row g-4">
        {reviewsData.map((review) => (
          <div className="col-md-6 col-lg-4" key={review.id}>
            <div className="card shadow-lg h-100 text-center p-3 border-0">
              <img
                src={review.image}
                alt={review.name}
                className="rounded-circle mx-auto mb-3"
                style={{ width: "120px", height: "120px", objectFit: "cover" }}
              />

              <h5 className="fw-bold">{review.title}</h5>
              <p className="text-muted small">{review.name}</p>

              <p className="mb-3">{review.review}</p>

              {/* Rating Stars */}
              <div className="text-warning mb-2">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
                {Array.from({ length: 5 - review.rating }).map((_, i) => (
                  <i key={i} className="far fa-star text-secondary"></i>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
