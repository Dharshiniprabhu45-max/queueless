
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import "./Booking.css";

function Booking() {
  const [searchParams] = useSearchParams();

  const [services, setServices] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [organization, setOrganization] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookingResult, setBookingResult] = useState(null);

  // Get available services from the backend
  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await API.get("/services");
        setServices(response.data);

        const selectedServiceId = searchParams.get("serviceId");

        if (selectedServiceId) {
          const matchingService = response.data.find(
            (item) =>
              String(item._id) === selectedServiceId ||
              String(item.id) === selectedServiceId
          );

          if (matchingService) {
            setService(matchingService._id);
          }
        }
      } catch (err) {
        setError("Unable to load services. Please check your backend.");
      }
    }

    fetchServices();
  }, [searchParams]);

  // Submit booking
  async function handleBooking(event) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setBookingResult(null);

    try {
      const response = await API.post("/bookings", {
        customerName,
        phone,
        service,
        organization,
        date,
        time,
      });

      setBookingResult(response.data.booking);

      // Clear the form
      setCustomerName("");
      setPhone("");
      setService("");
      setOrganization("");
      setDate("");
      setTime("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Booking failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <h1>Book Your Appointment</h1>
        <p>Choose your service and preferred appointment time.</p>

        {error && <p className="error-message">{error}</p>}

        {bookingResult ? (
          <div className="booking-success">
            <h2>Booking Successful!</h2>
            <p>Your appointment has been booked successfully.</p>

            <h3>Your Token Number</h3>
            <h1>{bookingResult.token}</h1>

            <p>
              <strong>Service:</strong> {bookingResult.serviceName}
            </p>
            <p>
              <strong>Organization:</strong> {bookingResult.organization}
            </p>
            <p>
              <strong>Date:</strong> {bookingResult.date}
            </p>
            <p>
              <strong>Time:</strong> {bookingResult.time}
            </p>
            <p>
              <strong>Queue Position:</strong> {bookingResult.queuePosition}
            </p>
            <p>
              <strong>Status:</strong> {bookingResult.status}
            </p>

            <button onClick={() => setBookingResult(null)}>
              Book Another Appointment
            </button>
          </div>
        ) : (
          <form onSubmit={handleBooking}>
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter 10-digit phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <div className="form-group">
              <label>Select Service</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
              >
                <option value="">Choose a service</option>

                {services.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Organization Name</label>
              <input
                type="text"
                placeholder="Enter hospital, bank or office name"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Appointment Date</label>
              <input
                type="date"
                value={date}
                min={new Date().toLocaleDateString("en-CA")}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Appointment Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Booking..." : "Book Appointment"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Booking;


