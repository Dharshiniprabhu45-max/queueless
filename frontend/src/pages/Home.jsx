
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <h1>Skip the Queue, Save Your Time!</h1>

        <p>
          Book your appointments, get your tokens,
          and track your waiting time from anywhere.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            Get Started
          </Link>

          <Link to="/login">
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>What We Offer</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>Online Booking</h3>
            <p>Book your tokens without standing in long queues.</p>
          </div>

          <div className="feature-card">
            <h3>Live Queue Tracking</h3>
            <p>Know your queue position and waiting time.</p>
          </div>

          <div className="feature-card">
            <h3>Staff Availability</h3>
            <p>Check whether doctors and officers are available.</p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How QueueLess Works</h2>

        <p>1. Choose your service.</p>
        <p>2. Book your appointment or token.</p>
        <p>3. Track your queue status.</p>
        <p>4. Visit when your turn approaches.</p>
      </section>

    </div>
  );
}

export default Home;
