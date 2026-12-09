
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Login.css";

function Login({ role = "customer" }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const portalDetails = {
    customer: {
      title: "Welcome back!",
      heading: "Customer Login",
      subtitle: "Your next visit, without the wait.",
      description: "Book appointments, receive tokens and stay updated on your queue.",
      button: "Sign in to your account",
      icon: "👤",
      endpoint: "/auth/customer/login",
      dashboard: "/customer-dashboard",
      register: "/customer/register",
    },
    staff: {
      title: "Welcome back!",
      heading: "Staff Portal",
      subtitle: "Your workday, made simpler.",
      description: "Manage appointments, update availability and keep your queue moving.",
      button: "Sign in as staff",
      icon: "👩‍💼",
      endpoint: "/auth/staff/login",
      dashboard: "/staff-dashboard",
    },
    admin: {
      title: "Welcome back!",
      heading: "Admin Portal",
      subtitle: "Your organization, under control.",
      description: "Manage your organization, staff and customer queues in one place.",
      button: "Sign in as admin",
      icon: "🛡️",
      endpoint: "/auth/admin/login",
      dashboard: "/admin-dashboard",
    },
  };

  const currentPortal = portalDetails[role] || portalDetails.customer;

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await API.post(currentPortal.endpoint, {
        email,
        password,
      });

      const { token, user } = response.data;

      if (!token || !user || user.role !== role) {
        throw new Error("Invalid login response. Please try again.");
      }

      localStorage.setItem("queuelessToken", token);
      localStorage.setItem("queuelessUser", JSON.stringify(user));

      navigate(currentPortal.dashboard);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">

      {/* Decorative background */}
      <div className="login-decoration decoration-one"></div>
      <div className="login-decoration decoration-two"></div>

      <div className="login-layout">

        {/* LEFT BRANDING PANEL */}
        <section className="login-brand-panel">

          <Link to="/" className="login-brand">
            <span className="brand-logo">Q</span>
            <span>Queue<span>Less</span></span>
          </Link>

          <div className="brand-content">
            <span className="brand-tagline">
              SMARTER QUEUES. BETTER DAYS.
            </span>

            <h1>
              Waiting less.
              <br />
              <span>Living more.</span>
            </h1>

            <p>
              Your time is valuable. Book appointments, track
              your token and enjoy a smarter way to manage
              everyday visits.
            </p>

            <div className="brand-illustration">
              <div className="illustration-circle circle-back"></div>
              <div className="illustration-circle circle-front"></div>

              <div className="illustration-clock">⏱️</div>
              <div className="illustration-ticket">🎟️</div>
              <div className="illustration-sparkle sparkle-one">✦</div>
              <div className="illustration-sparkle sparkle-two">✧</div>

              <div className="illustration-caption">
                <span className="caption-check">✓</span>
                Your time. Your turn. Your control.
              </div>
            </div>
          </div>

          <div className="brand-footer">
            © 2026 QueueLess. Making waiting easier.
          </div>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="login-form-panel">

          <div className="login-form-wrapper">

            <div className="mobile-brand">
              <span className="brand-logo">Q</span>
              <span>Queue<span>Less</span></span>
            </div>

            <div className="login-heading">
              <div className="login-role-icon">
                {currentPortal.icon}
              </div>

              <span className="login-welcome">
                {currentPortal.title}
              </span>

              <h2>{currentPortal.heading}</h2>

              <p>{currentPortal.subtitle}</p>
            </div>

            {/* ROLE SWITCHER */}
            <div className="role-switcher">
              <Link
                to="/customer/login"
                className={role === "customer" ? "active" : ""}
              >
                Customer
              </Link>

              <Link
                to="/staff/login"
                className={role === "staff" ? "active" : ""}
              >
                Staff
              </Link>

              <Link
                to="/admin/login"
                className={role === "admin" ? "active" : ""}
              >
                Admin
              </Link>
            </div>

            <p className="login-description">
              {currentPortal.description}
            </p>

            {error && (
              <div className="login-error">
                <span>⚠</span>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="login-form">

              <div className="login-input-group">
                <label htmlFor="login-email">Email Address</label>

                <div className="login-input-wrapper">
                  <span className="input-icon">✉</span>

                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="login-input-group">
                <label htmlFor="login-password">Password</label>

                <div className="login-input-wrapper">
                  <span className="input-icon">🔒</span>

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                {loading ? "Signing in..." : currentPortal.button}
                {!loading && <span>→</span>}
              </button>

            </form>

            {role === "customer" && (
              <div className="login-register">
                Don't have an account?
                <Link to={currentPortal.register}> Create an account</Link>
              </div>
            )}

            <div className="login-security">
              <span>🔐</span>
              Your account is protected with secure authentication.
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;

