const mongoose = require("mongoose");

/**
 * Registration Schema
 * Represents a single user's registration for an event.
 */
const registrationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    minlength: [2, "Name must be at least 2 characters long"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "Please enter a valid email address",
    ],
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    trim: true,
    match: [/^\+?[0-9]{7,15}$/, "Please enter a valid phone number"],
  },
  event: {
    type: String,
    required: [true, "Please select an event"],
    enum: [
      "Tech Innovators Summit 2026",
      "Startup Founders Meetup",
      "AI & Machine Learning Workshop",
      "Design Thinking Bootcamp",
      "Music & Arts Festival",
    ],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Registration", registrationSchema);
