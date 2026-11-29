
import { Link } from 'react-router-dom';

function CustomerDashboard() {
  return (
    <div className="customer-dashboard">

      <section className="dashboard-header">
        <h1>Welcome to QueueLess!</h1>
        <p>Manage your appointments and save your valuable time.</p>
      </section>

      <section className="dashboard-services">
        <h2>Explore Services</h2>

        <div className="service-container">

          <div className="service-card">
            <h3>Hospitals</h3>
            <p>Book doctor appointments easily.</p>
            <Link to="/booking">Book Now</Link>
          </div>

          <div className="service-card">
            <h3>Banks</h3>
            <p>Avoid long queues at bank counters.</p>
            <Link to="/booking">Book Now</Link>
          </div>

          <div className="service-card">
            <h3>Government Offices</h3>
            <p>Manage your visits without waiting.</p>
            <Link to="/booking">Book Now</Link>
          </div>

          <div className="service-card">
            <h3>Service Centers</h3>
            <p>Book your service appointments.</p>
            <Link to="/booking">Book Now</Link>
          </div>

        </div>
      </section>

      <section className="dashboard-actions">
        <h2>My Activities</h2>

        <Link to="/booking">Book an Appointment</Link>

        <Link to="/queue-status">Track My Queue</Link>
      </section>

    </div>
  );
}

export default CustomerDashboard;
