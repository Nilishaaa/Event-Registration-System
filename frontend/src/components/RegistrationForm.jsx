import { useState } from "react";
import toast from "react-hot-toast";
import { User, Mail, Phone, CalendarDays, Send } from "lucide-react";
import api from "../api/axios";
import { EVENTS } from "../constants";
import LoadingSpinner from "./LoadingSpinner";

const INITIAL_STATE = {
  name: "",
  email: "",
  phone: "",
  event: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

const RegistrationForm = ({ onRegistered }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!PHONE_REGEX.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number (7-15 digits)";
    }

    if (!formData.event) {
      newErrors.event = "Please select an event";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post("/register", formData);
      toast.success(res.data.message || "Registration successful!");
      setFormData(INITIAL_STATE);
      setErrors({});
      onRegistered?.(res.data.data);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card form-card slide-up">
      <div className="form-header">
        <h2>Register for an Event</h2>
        <p>Fill in your details below to secure your spot.</p>
      </div>

      {/* Name */}
      <div className="field-group">
        <label htmlFor="name" className="field-label">
          Full Name
        </label>
        <div className="field-input-wrap">
          <span className="field-icon">
            <User size={18} />
          </span>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            className={`field-input${errors.name ? " has-error" : ""}`}
          />
        </div>
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="field-group">
        <label htmlFor="email" className="field-label">
          Email Address
        </label>
        <div className="field-input-wrap">
          <span className="field-icon">
            <Mail size={18} />
          </span>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            className={`field-input${errors.email ? " has-error" : ""}`}
          />
        </div>
        {errors.email && <p className="field-error">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div className="field-group">
        <label htmlFor="phone" className="field-label">
          Phone Number
        </label>
        <div className="field-input-wrap">
          <span className="field-icon">
            <Phone size={18} />
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+1 234 567 8901"
            value={formData.phone}
            onChange={handleChange}
            className={`field-input${errors.phone ? " has-error" : ""}`}
          />
        </div>
        {errors.phone && <p className="field-error">{errors.phone}</p>}
      </div>

      {/* Event */}
      <div className="field-group">
        <label htmlFor="event" className="field-label">
          Select Event
        </label>
        <div className="field-input-wrap">
          <span className="field-icon">
            <CalendarDays size={18} />
          </span>
          <select
            id="event"
            name="event"
            value={formData.event}
            onChange={handleChange}
            className={`field-select${errors.event ? " has-error" : ""}`}
          >
            <option value="">Choose an event...</option>
            {EVENTS.map((evt) => (
              <option key={evt} value={evt}>
                {evt}
              </option>
            ))}
          </select>
        </div>
        {errors.event && <p className="field-error">{errors.event}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-block">
        {isSubmitting ? (
          <>
            <LoadingSpinner size={18} />
            Submitting...
          </>
        ) : (
          <>
            <Send size={18} />
            Register Now
          </>
        )}
      </button>
    </form>
  );
};

export default RegistrationForm;
