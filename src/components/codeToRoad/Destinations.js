import "./Destinations.css";
const destinationData = [
  {
    id: 1,
    name: "Charminar",
    description:
      "The iconic monument of Hyderabad, a must-visit historic landmark.",
    image:
      "https://media.istockphoto.com/id/2168524178/photo/group-of-people-in-front-of-building.webp?a=1&b=1&s=612x612&w=0&k=20&c=o40wcI_qrhIA6kzquiwu3EkUrtSpV46crMeZ4Pk9poE=",
  },
  {
    id: 2,
    name: "Golconda Fort",
    description:
      "A majestic hilltop fort offering stunning views and rich history.",
    image:
      "https://images.unsplash.com/photo-1662925725008-acceac88c39c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z29sY29uZGElMjBmb3J0fGVufDB8fDB8fHww",
  },
  {
    id: 3,
    name: "Hussain Sagar Lake",
    description:
      "A beautiful lake famous for its large Buddha statue and boating.",
    image:
      "https://images.unsplash.com/photo-1712422813106-dfb845a8a7ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SHVzc2FpbiUyMFNhZ2FyJTIwTGFrZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 4,
    name: "Ramoji Film City",
    description:
      "One of the world’s largest film studio complexes with guided tours.",
    image:
      "https://media.istockphoto.com/id/493378644/photo/japanese-park-in-ramoji-film-city.webp?a=1&b=1&s=612x612&w=0&k=20&c=BsOEETgJ-bLz7MO0M8GIckUXZY8jzWassT9CQJzMSrw=",
  },
  {
    id: 5,
    name: "Qutb Shahi Tombs",
    description:
      "Magnificent royal tombs surrounded by serene landscaped gardens.",
    image:
      "https://media.istockphoto.com/id/472991998/photo/qutb-shahi-tombs-in-hyderabad-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=qoUvnh2cv41fRlj6f38sWJMFvIY9cmpFVv_51ifQSW0=",
  },
];

const Destinations = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5 fw-bold display-5">
        Explore Destinations
      </h1>

      {/* Destination Cards */}
      <div className="row g-4 destinations-row">
        {destinationData.map((item) => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div className="card shadow-sm border-0 h-100 d-flex flex-column destination-card">
              <img
                src={item.image}
                loading="lazy"
                className="card-img-top destination-img"
                alt={item.name}
              />
              <div className="card-body d-flex flex-column flex-grow-1 p-4 destination-body">
                <h5 className="card-title fw-bold mb-2">{item.name}</h5>
                <p className="card-text text-muted flex-grow-1">
                  {item.description}
                </p>
              </div>
              <div className="d-grid gap-2 p-4 pt-0 desti-buttons">
                <button className="btn btn-outline-primary btn-sm fw-semibold">
                  View Details
                </button>
                <button className="btn btn-primary btn-sm fw-semibold">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
