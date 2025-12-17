const servicesData = [
  {
    id: 1,
    title: "City to City Rides",
    description:
      "Comfortable, safe and affordable long-distance travel between popular cities.",
    icon: "fas fa-route",
  },
  {
    id: 2,
    title: "Local Sightseeing",
    description:
      "Explore local attractions with a professional driver and flexible schedule.",
    icon: "fas fa-binoculars",
  },
  {
    id: 3,
    title: "Airport Transfers",
    description: "On-time pickup and drop service to all major airports.",
    icon: "fas fa-plane-departure",
  },
  {
    id: 4,
    title: "Holiday Packages",
    description:
      "Pre-planned and customizable holiday trips to top Indian destinations.",
    icon: "fas fa-suitcase-rolling",
  },
  {
    id: 5,
    title: "Corporate Travel",
    description:
      "Premium corporate travel solutions with monthly subscription plans.",
    icon: "fas fa-briefcase",
  },
  {
    id: 6,
    title: "Adventure Rides",
    description:
      "Mountain, desert & forest road trips planned for thrill-seekers.",
    icon: "fas fa-mountain",
  },
];

//
const Services = () => {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-5">Our Destination Services</h2>

      <div className="row g-4">
        {servicesData.map((service) => (
          <div className="col-md-6 col-lg-4" key={service.id}>
            <div className="card h-100 shadow border-0 p-4 text-center">
              <div className="mb-3">
                <i className={`${service.icon} fa-3x text-dark`}></i>
              </div>
              <h5 className="fw-bold mb-2">{service.title}</h5>
              <p className="text-muted">{service.description}</p>
              <button className="btn btn-dark mt-auto">Explore</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
