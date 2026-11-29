
import { Link } from 'react-router-dom';

function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      <section className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your services, staff and customer queues.</p>
      </section>

      <section className="admin-overview">
        <h2>Management Options</h2>

        <div className="admin-container">

          <div className="admin-card">
            <h3>Manage Services</h3>
            <p>View and manage the services offered by your organization.</p>
            <Link to="/booking">View Services</Link>
          </div>

          <div className="admin-card">
            <h3>Staff Availability</h3>
            <p>Manage staff attendance and availability.</p>
            <button type="button">Manage Staff</button>
          </div>

          <div className="admin-card">
            <h3>Queue Management</h3>
            <p>Monitor customer tokens and waiting queues.</p>
            <Link to="/queue-status">View Queue</Link>
          </div>

          <div className="admin-card">
            <h3>Appointments</h3>
            <p>View and manage customer appointments.</p>
            <Link to="/booking">View Appointments</Link>
          </div>

        </div>
      </section>

    </div>
  );
}

export default AdminDashboard;
