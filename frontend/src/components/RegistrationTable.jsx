import { useState } from "react";
import { Trash2, Mail, Phone, CalendarDays, Inbox } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const RegistrationTable = ({ registrations, onDelete }) => {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
  };

  if (registrations.length === 0) {
    return (
      <div className="empty-state fade-in">
        <div className="empty-state-icon">
          <Inbox size={26} />
        </div>
        <h3>No registrations yet</h3>
        <p>New sign-ups will show up here as soon as they come in.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap fade-in">
      {/* Desktop table view */}
      <div className="reg-table-wrap-desktop">
        <table className="reg-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Event</th>
              <th>Registered On</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={reg._id}>
                <td className="reg-name-cell">{reg.name}</td>
                <td>{reg.email}</td>
                <td>{reg.phone}</td>
                <td>
                  <span className="badge">{reg.event}</span>
                </td>
                <td>{formatDate(reg.createdAt)}</td>
                <td className="text-right">
                  <button
                    onClick={() => handleDelete(reg._id)}
                    disabled={deletingId === reg._id}
                    className="btn-danger-outline"
                  >
                    {deletingId === reg._id ? (
                      <LoadingSpinner size={14} />
                    ) : (
                      <Trash2 size={14} />
                    )}
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card view */}
      <div className="reg-cards">
        {registrations.map((reg) => (
          <div key={reg._id} className="reg-mobile-card">
            <div className="reg-mobile-top">
              <div>
                <h4 className="reg-mobile-name">{reg.name}</h4>
                <span className="badge" style={{ marginTop: "6px", display: "inline-block" }}>
                  {reg.event}
                </span>
              </div>
              <button
                onClick={() => handleDelete(reg._id)}
                disabled={deletingId === reg._id}
                className="btn-danger-icon"
              >
                {deletingId === reg._id ? <LoadingSpinner size={14} /> : <Trash2 size={14} />}
              </button>
            </div>
            <div className="reg-mobile-details">
              <p className="reg-mobile-detail">
                <Mail size={14} /> {reg.email}
              </p>
              <p className="reg-mobile-detail">
                <Phone size={14} /> {reg.phone}
              </p>
              <p className="reg-mobile-detail">
                <CalendarDays size={14} /> {formatDate(reg.createdAt)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegistrationTable;
