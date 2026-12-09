
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Services from "./components/Services";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Booking from "./pages/Booking";
import QueueStatus from "./pages/QueueStatus";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home and Services */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />

        {/* Customer Portal */}
        <Route
          path="/customer/login"
          element={<Login role="customer" />}
        />

        <Route
          path="/customer/register"
          element={<Register />}
        />

        <Route
          path="/customer-dashboard"
          element={<CustomerDashboard />}
        />

        {/* Staff Portal */}
        <Route
          path="/staff/login"
          element={<Login role="staff" />}
        />

        {/* Admin Portal */}
        <Route
          path="/admin/login"
          element={<Login role="admin" />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        {/* Booking and Queue */}
        <Route path="/booking" element={<Booking />} />
        <Route path="/queue-status" element={<QueueStatus />} />

        {/* Old login URLs */}
        <Route
          path="/login"
          element={<Navigate to="/customer/login" replace />}
        />

        <Route
          path="/register"
          element={<Navigate to="/customer/register" replace />}
        />

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

