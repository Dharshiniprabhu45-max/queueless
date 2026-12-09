
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "./Home.css";

function Home() {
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

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await API.get("/services");
        setServices(response.data);
      } catch (err) {
        console.error("Error loading services:", err);
        setError("Unable to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-dot"></span>
            SMART QUEUE MANAGEMENT PLATFORM
          </div>

          <h1>
            Your Time Matters.
            <br />
            <span>Skip the Wait.</span>
          </h1>

          <p>
            Book appointments, get your digital token, and track
            your queue in real time. Your time is too valuable
            to spend waiting.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">
              Get Started <span>→</span>
            </Link>

            <Link to="/login" className="secondary-btn">
              Sign In
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span>👩</span>
              <span>👨</span>
              <span>👩‍💼</span>
            </div>
            <p>Smarter waiting starts here.</p>
          </div>
        </div>

        {/* QUEUE PREVIEW */}
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="queue-preview">
            <div className="preview-top">
              <div>
                <span className="preview-label">YOUR QUEUE</span>
                <h3>Live Overview</h3>
              </div>
              <span className="online-status">● Live</span>
            </div>

            <div className="token-card">
              <div>
                <span className="preview-label">YOUR TOKEN</span>
                <h2>QL-024</h2>
                <span className="token-service">Hospital Appointment</span>
              </div>
              <div className="token-icon">🎟️</div>
            </div>

            <div className="queue-stats">
              <div>
                <span className="preview-label">YOUR POSITION</span>
                <h2>04 <small>in queue</small></h2>
              </div>
              <div>
                <span className="preview-label">EST. WAIT TIME</span>
                <h2>12 <small>mins</small></h2>
              </div>
            </div>

            <div className="queue-progress">
              <div className="progress-heading">
                <span>Queue progress</span>
                <span>60%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>
            </div>

            <div className="preview-footer">
              <span className="footer-check">✓</span>
              Your appointment is being tracked
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <span>⚡</span>
            <div>
              <strong>Easy Booking</strong>
              <small>Just a few clicks</small>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span>⏱️</span>
            <div>
              <strong>Save Your Time</strong>
              <small>Wait smarter, not longer</small>
            </div>
          </div>
        </div>

        <div className="hero-bottom-text">
          <span>01</span>
          <span className="bottom-line"></span>
          A BETTER WAY TO WAIT
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span className="section-label">EXPLORE QUEUELESS</span>
          <h2>One platform. <span>Many services.</span></h2>
          <p>
            From healthcare to everyday services, manage your
            appointments without the hassle of waiting.
          </p>
        </div>

        {loading ? (
          <p className="services-message">Loading services...</p>
        ) : error ? (
          <p className="services-message error">{error}</p>
        ) : services.length === 0 ? (
          <p className="services-message">No services available yet.</p>
        ) : (
          <div className="modern-services-grid">
            {services.map((service, index) => (
              <article
                className="modern-service-card"
                key={service._id || service.id}
                style={{ "--card-index": index }}
              >
                <div className="service-card-top">
                  <div className="modern-service-icon">
                    {icons[service.name] || "✨"}
                  </div>
                  <span className="service-arrow">↗</span>
                </div>

                <h3>{service.name}</h3>

                <p>
                  {service.description ||
                    "Book your service online and avoid waiting in queues."}
                </p>

                <Link
                  to={`/booking?serviceId=${service._id || service.id}`}
                  className="service-link"
                >
                  Book a token <span>→</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <div className="features-intro">
          <span className="section-label">WHY QUEUELESS?</span>
          <h2>
            Less waiting.
            <br />
            <span>More living.</span>
          </h2>
          <p>
            We make everyday appointments easier with smart
            technology that keeps you informed and in control.
          </p>
          <Link to="/register" className="text-link">
            Start your journey <span>→</span>
          </Link>
        </div>

        <div className="features-list">
          <div className="feature-item">
            <div className="feature-icon">📱</div>
            <div>
              <h3>Book From Anywhere</h3>
              <p>Reserve your token online without visiting the location first.</p>
            </div>
            <span className="feature-number">01</span>
          </div>

          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <div>
              <h3>Live Queue Tracking</h3>
              <p>Know your token position and estimated waiting time.</p>
            </div>
            <span className="feature-number">02</span>
          </div>

          <div className="feature-item">
            <div className="feature-icon">👨‍💼</div>
            <div>
              <h3>Staff Availability</h3>
              <p>Check service and staff availability before you visit.</p>
            </div>
            <span className="feature-number">03</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps-section">
        <div className="section-heading">
          <span className="section-label">SIMPLE AS 1, 2, 3</span>
          <h2>How QueueLess <span>works.</span></h2>
          <p>Your next appointment is only a few steps away.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-emoji">🔎</div>
            <h3>Choose a Service</h3>
            <p>Explore and select the service you need.</p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-emoji">🎟️</div>
            <h3>Get Your Token</h3>
            <p>Book your appointment and receive your token.</p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-emoji">📍</div>
            <h3>Track Your Queue</h3>
            <p>Follow your queue and arrive at the right time.</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-section">
        <div>
          <span className="cta-label">YOUR TIME IS PRECIOUS</span>
          <h2>Ready to leave the waiting behind?</h2>
          <p>Make your next appointment the smarter way.</p>
        </div>
        <Link to="/register" className="cta-button">
          Join QueueLess <span>→</span>
        </Link>
      </section>

    </main>
  );
}

export default Home;

