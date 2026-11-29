
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login-page">

      <div className="login-container">

        <h1>Welcome Back!</h1>

        <p>Login to continue to QueueLess</p>

        <form>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit">Login</button>

        </form>

        <p className="register-link">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
