
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h2>QueueLess</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/customer-dashboard">Customer</Link>
        <Link to="/admin-dashboard">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;

