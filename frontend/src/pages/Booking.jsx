
import { useState } from 'react';

function Booking() {

  const [service, setService] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  function handleBooking(event) {
    event.preventDefault();

    alert('Booking form submitted! Booking functionality will be added later.');
  }

  return (
    <div className="booking-page">

      <div className="booking-container">

        <h1>Book Your Appointment</h1>

        <p>Choose your service and preferred appointment time.</p>

        <form onSubmit={handleBooking}>

          <div className="form-group">
            <label>Select Service</label>

            <select
              value={service}
              onChange={(event) => setService(event.target.value)}
              required
            >
              <option value="">Choose a service</option>
              <option value="Hospital">Hospital</option>
              <option value="Bank">Bank</option>
              <option value="Government Office">Government Office</option>
              <option value="Service Center">Service Center</option>
            </select>
          </div>

          <div className="form-group">
            <label>Organization Name</label>

            <input
              type="text"
              placeholder="Enter hospital, bank or office name"
              value={organization}
              onChange={(event) => setOrganization(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment Date</label>

            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment Time</label>

            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              required
            />
          </div>

          <button type="submit">Book Appointment</button>

        </form>

      </div>

    </div>
  );
}

export default Booking;
