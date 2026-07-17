import { useEffect, useState, useMemo } from "react";
import toast from "react-hot-toast";
import { Users, CalendarCheck, Filter, RefreshCcw } from "lucide-react";
import api from "../api/axios";
import { EVENTS } from "../constants";
import StatCard from "../components/StatCard";
import RegistrationTable from "../components/RegistrationTable";
import LoadingSpinner from "../components/LoadingSpinner";

const AdminDashboard = () => {
  const [registrations, setRegistrations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState("All");

  const fetchRegistrations = async () => {
    setIsLoading(true);
    try {
      const params = selectedEvent !== "All" ? { event: selectedEvent } : {};
      const res = await api.get("/registrations", { params });
      setRegistrations(res.data.data || []);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to load registrations. Is the backend server running?";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEvent]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/registrations/${id}`);
      setRegistrations((prev) => prev.filter((r) => r._id !== id));
      toast.success("Registration deleted");
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete registration";
      toast.error(message);
    }
  };

  const uniqueEventsCount = useMemo(() => {
    const set = new Set(registrations.map((r) => r.event));
    return set.size;
  }, [registrations]);

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage and review all event registrations in one place.</p>
          </div>
          <button onClick={fetchRegistrations} className="btn-ghost">
            <RefreshCcw size={16} className={isLoading ? "spin-icon" : ""} style={isLoading ? { animation: "spin 0.9s linear infinite" } : undefined} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <StatCard icon={Users} label="Total Registrations" value={registrations.length} accent="brand" />
          <StatCard icon={CalendarCheck} label="Events With Sign-ups" value={uniqueEventsCount} accent="emerald" />
          <StatCard icon={Filter} label="Currently Viewing" value={selectedEvent === "All" ? "All Events" : selectedEvent} accent="amber" />
        </div>

        {/* Filter bar */}
        <div className="filter-bar">
          <button
            onClick={() => setSelectedEvent("All")}
            className={`chip${selectedEvent === "All" ? " active" : ""}`}
          >
            All Events
          </button>
          {EVENTS.map((evt) => (
            <button
              key={evt}
              onClick={() => setSelectedEvent(evt)}
              className={`chip${selectedEvent === evt ? " active" : ""}`}
            >
              {evt}
            </button>
          ))}
        </div>

        {/* Table / loading / empty states */}
        {isLoading ? (
          <div className="loading-block">
            <LoadingSpinner size={32} className="loading-spinner-accent" />
            <p>Loading registrations...</p>
          </div>
        ) : (
          <RegistrationTable registrations={registrations} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
