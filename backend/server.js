
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware to read JSON data
app.use(express.json());
app.use(cors());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to QueueLess Backend!");
});

// Sample services
let services = [
    {
        id: 1,
        name: "Hospital",
        description: "Book doctor appointments"
    },
    {
        id: 2,
        name: "Bank",
        description: "Book bank service tokens"
    },
    {
        id: 3,
        name: "Government Office",
        description: "Book government office appointments"
    },
    {
        id: 4,
        name: "Service Center",
        description: "Book service appointments"
    }
];

// GET API - View all services
app.get("/api/services", (req, res) => {
    res.json(services);
});

// GET API - View a single service using its ID
app.get("/api/services/:id", (req, res) => {

    const id = Number(req.params.id);

    const service = services.find((s) => s.id === id);

    if (!service) {
        return res.status(404).json({
            message: "Service not found"
        });
    }

    res.json(service);
});

// POST API - Add a new service
app.post("/api/services", (req, res) => {

    const newService = {
        id: services.length + 1,
        name: req.body.name,
        description: req.body.description
    };

    services.push(newService);

    res.status(201).json({
        message: "Service added successfully!",
        service: newService
    });
});

// PUT API - Update a service using its ID
app.put("/api/services/:id", (req, res) => {

    const id = Number(req.params.id);

    const service = services.find((s) => s.id === id);

    if (!service) {
        return res.status(404).json({
            message: "Service not found"
        });
    }

    service.name = req.body.name;
    service.description = req.body.description;

    res.json({
        message: "Service updated successfully!",
        service: service
    });
});

// DELETE API - Delete a service using its ID
app.delete("/api/services/:id", (req, res) => {

    const id = Number(req.params.id);

    const serviceIndex = services.findIndex(
        (s) => s.id === id
    );

    if (serviceIndex === -1) {
        return res.status(404).json({
            message: "Service not found"
        });
    }

    const deletedService = services.splice(serviceIndex, 1);

    res.json({
        message: "Service deleted successfully!",
        service: deletedService[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`QueueLess server running on port ${PORT}`);
    console.log(`URL: http://localhost:${PORT}/`);
});


