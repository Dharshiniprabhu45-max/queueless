
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const icons = {
    Hospital: "🏥",
    Bank: "🏦",
    "Government Office": "🏛️",
    "Service Center": "🛠️",
    Salon: "💇"
  };

  const descriptions = {
    Hospital: "Book doctor appointments and skip hospital queues.",
    Bank: "Complete your banking services without long waits.",
    "Government Office": "Schedule government office visits easily.",
    "Service Center": "Book repair and customer service appointments.",
    Salon: "Reserve your salon appointment at your convenience."
  };

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/services");
        setServices(response.data);
      } catch (err) {
        console.error("Failed to fetch services:", err);
        setError("Unable to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const user = JSON.parse(
    localStorage.getItem("queuelessUser") || "{}"
  );

  return (
    <main className="customer-dashboard">

      {/* WELCOME SECTION */}
      <section className="customer-welcome">
        <div className="welcome-content">
          <span className="welcome-tag">
            ✨ YOUR PERSONAL DASHBOARD
          </span>

          <h1>
            Welcome back{user.name ? `, ${user.name}` : ""}!
            <br />
            <span>Ready to save some time?</span>
          </h1>

          <p>
            Manage your appointments, explore services and
            track your queue — all in one place.
          </p>

          <Link to="/booking" className="welcome-button">
            Book an Appointment <span>→</span>
          </Link>
        </div>

        <div className="welcome-art">
          <div className="welcome-art-circle"></div>
          <div className="welcome-art-icon">🎟️</div>
          <div className="welcome-art-small small-one">⏱️</div>
          <div className="welcome-art-small small-two">✨</div>
          <div className="welcome-art-caption">
            Your time matters!
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="customer-stats">
        <div className="customer-stat-card">
          <div className="stat-icon lavender-icon">🎟️</div>
          <div>
            <h3>{services.length}</h3>
            <p>Available Services</p>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="stat-icon blue-icon">📅</div>
          <div>
            <h3>Easy</h3>
            <p>Online Booking</p>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="stat-icon green-icon">📍</div>
          <div>
            <h3>Live</h3>
            <p>Queue Tracking</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="customer-services">
        <div className="customer-section-heading">
          <div>
            <span className="customer-section-label">
              FIND YOUR SERVICE
            </span>
            <h2>Explore Services</h2>
            <p>Choose a service and book your token in just a few clicks.</p>
          </div>

          <span className="service-count">
            {services.length} Services
          </span>
        </div>

        {loading ? (
          <div className="customer-message">
            <span>⏳</span>
            Loading services...
          </div>
        ) : error ? (
          <div className="customer-message customer-error">
            {error}
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        ) : services.length === 0 ? (
          <div className="customer-message">
            No services are currently available.
          </div>
        ) : (
          <div className="customer-service-grid">
            {services.map((service) => (
              <article
                className="customer-service-card"
                key={service._id || service.id}
              >
                <div className="customer-service-top">
                  <div className="customer-service-icon">
                    {icons[service.name] || "✨"}
                  </div>

                  <span className="service-card-arrow">↗</span>
                </div>

                <h3>{service.name}</h3>

                <p>
                  {service.description ||
                    descriptions[service.name] ||
                    "Book your appointment and save your valuable time."}
                </p>

                <Link
                  to={`/booking?serviceId=${service._id || service.id}`}
                  className="customer-book-link"
                >
                  Book Now <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ACTIVITIES */}
      <section className="customer-activities">
        <div className="activity-heading">
          <div>
            <span className="customer-section-label">
              QUICK ACCESS
            </span>
            <h2>Manage Your Activities</h2>
            <p>Everything you need for your QueueLess journey.</p>
          </div>

          <div className="activity-decoration">💜</div>
        </div>

        <div className="activity-grid">
          <Link to="/booking" className="activity-card">
            <div className="activity-icon">📅</div>
            <div>
              <h3>Book an Appointment</h3>
              <p>Choose a service and reserve your token.</p>
            </div>
            <span>→</span>
          </Link>

          <Link to="/queue-status" className="activity-card">
            <div className="activity-icon">🎟️</div>
            <div>
              <h3>Track My Queue</h3>
              <p>Check your token and waiting status.</p>
            </div>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* BOTTOM MESSAGE */}
      <section className="customer-bottom-banner">
        <div>
          <h2>Less waiting, more living. 💜</h2>
          <p>Thank you for choosing QueueLess!</p>
        </div>
        <span>QUEUELESS</span>
      </section>

    </main>
  );
}

export default CustomerDashboard;

