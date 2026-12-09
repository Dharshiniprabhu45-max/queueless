import { useState } from "react";
import API from "../api/axios";
import "./QueueStatus.css";

function QueueStatus() {
  const [token, setToken] = useState("");
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event) {
    event.preventDefault();

    if (!token.trim()) {
      setError("Please enter your token number.");
      return;
    }

    setLoading(true);
    setError("");
    setBooking(null);

    try {
      const response = await API.get(
        `/bookings/token/${encodeURIComponent(token.trim())}`
      );

      const result = response.data.booking || response.data;

      if (!result || !result.token) {
        setError("Booking not found. Please check your token number.");
      } else {
        setBooking(result);
      }
    } catch (err) {
      console.error("Error fetching booking:", err);

      setError(
        err.response?.status === 404
          ? "Booking not found. Please check your token number."
          : err.response?.data?.message ||
            "Unable to fetch booking details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const queuePosition = Number(booking?.queuePosition);
  const hasQueuePosition =
    booking?.queuePosition !== undefined &&
    booking?.queuePosition !== null &&
    Number.isFinite(queuePosition);

  const peopleAhead = hasQueuePosition
    ? Math.max(0, queuePosition - 1)
    : null;

  const status = booking?.status || "Pending";

  const statusClass = status.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="queue-status-page">
      <div className="queue-status-container">

        <div className="queue-heading">
          <span className="queue-eyebrow">QUEUELESS TRACKER</span>

          <h1>Track Your Queue</h1>

          <p>
            Your time matters. Check your appointment and queue status
            anytime, anywhere.
          </p>
        </div>

        <div className="queue-search-card">
          <div className="search-icon">⌕</div>

          <h2>Find Your Token</h2>

          <p>Enter the token number you received after booking.</p>

          <form onSubmit={handleSearch} className="queue-search-form">
            <input
              type="text"
              placeholder="Example: QL-123456"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Track My Queue"}
              {!loading && <span> →</span>}
            </button>
          </form>

          {error && (
            <div className="queue-error">
              <span>!</span>
              {error}
            </div>
          )}
        </div>

        {booking && (
          <div className="queue-result">

            <div className="queue-result-header">
              <div>
                <span className="queue-eyebrow">YOUR APPOINTMENT</span>
                <h2>Booking Details</h2>
              </div>

              <span className={`booking-status ${statusClass}`}>
                {status}
              </span>
            </div>

            <div className="token-display">
              <span>Your Token Number</span>
              <h1>{booking.token}</h1>
              <p>Keep this token ready when your turn arrives.</p>
            </div>

            <div className="queue-stats">
              <div className="queue-stat-card">
                <span className="stat-icon">#</span>
                <p>Queue Position</p>
                <h2>{hasQueuePosition ? queuePosition : "—"}</h2>
              </div>

              <div className="queue-stat-card">
                <span className="stat-icon">♙</span>
                <p>People Ahead</p>
                <h2>{peopleAhead !== null ? peopleAhead : "—"}</h2>
              </div>
            </div>

            <div className="appointment-details">
              <h3>Appointment Information</h3>

              <div className="appointment-grid">
                <div className="appointment-item">
                  <span>Service</span>
                  <strong>{booking.serviceName || "Not available"}</strong>
                </div>

                <div className="appointment-item">
                  <span>Organization</span>
                  <strong>{booking.organization || "Not available"}</strong>
                </div>

                <div className="appointment-item">
                  <span>Appointment Date</span>
                  <strong>{booking.date || "Not available"}</strong>
                </div>

                <div className="appointment-item">
                  <span>Appointment Time</span>
                  <strong>{booking.time || "Not available"}</strong>
                </div>
              </div>
            </div>

            <div className="queue-bottom-message">
              <span>✦</span>
              <p>
                {status.toLowerCase() === "completed"
                  ? "Your appointment has been completed. Thank you for using QueueLess!"
                  : status.toLowerCase() === "cancelled"
                  ? "This booking has been cancelled."
                  : "Stay updated with your queue status. Thank you for choosing QueueLess!"}
              </p>
            </div>

          </div>
        )}

        {!booking && !error && (
          <div className="queue-help">
            <span>✦</span>
            <div>
              <strong>How does it work?</strong>
              <p>
                Enter your booking token above to view your appointment
                information and available queue details.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default QueueStatus;
