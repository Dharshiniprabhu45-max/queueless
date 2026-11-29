
function QueueStatus() {
  return (
    <div className="queue-status-page">

      <div className="queue-status-container">

        <h1>My Queue Status</h1>

        <p>Track your appointment and waiting position.</p>

        <div className="queue-card">

          <h2>Your Token Number</h2>
          <h1 className="token-number">A-025</h1>

          <div className="queue-details">

            <div>
              <h3>Now Serving</h3>
              <p>A-020</p>
            </div>

            <div>
              <h3>People Ahead</h3>
              <p>4</p>
            </div>

            <div>
              <h3>Estimated Wait</h3>
              <p>20 Minutes</p>
            </div>

          </div>

          <div className="queue-message">
            <p>Your turn is approaching. Please be ready!</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default QueueStatus;
