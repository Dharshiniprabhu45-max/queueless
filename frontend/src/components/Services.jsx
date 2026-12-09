


import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Services.css";

function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const icons = {
        Hospital: "🏥",
        Bank: "🏦",
        "Government Office": "🏛️",
        "Service Center": "🛠️",
        Salon: "💇"
    };

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await API.get("/services");

                console.log("Services received from backend:", response.data);

                // Display all services received from MongoDB
                setServices(response.data);
            } catch (err) {
                console.error("Error fetching services:", err);
                setError("Unable to load services. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return (
            <div className="services-message">
                Loading services...
            </div>
        );
    }

    if (error) {
        return (
            <div className="services-message error">
                {error}
            </div>
        );
    }

    return (
        <div className="services-page">

            <div className="services-header">
                <span className="services-tag">
                    QUEUELESS SERVICES
                </span>

                <h1>Explore Our Services</h1>

                <p>
                    Choose a service, book your token, and save your
                    valuable time. No more standing in long queues!
                </p>
            </div>

            {services.length === 0 ? (
                <p className="services-message">
                    No services available.
                </p>
            ) : (
                <div className="services-grid">

                    {services.map((service) => (
                        <div
                            className="service-card"
                            key={service._id || service.id}
                        >
                            <div className="service-icon">
                                {icons[service.name] || "✨"}
                            </div>

                            <h2>{service.name}</h2>

                            <p>
                                {service.description ||
                                    "Book your service online and avoid waiting in queues."}
                            </p>

                            <button
                                onClick={() => {
                                    window.location.href =
                                        `/booking?serviceId=${service._id}`;
                                }}
                            >
                                Book Now →
                            </button>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Services;
