const Registration = require("../models/Registration");

/**
 * @desc    Register a new user for an event
 * @route   POST /api/register
 * @access  Public
 */
const createRegistration = async (req, res) => {
  try {
    const { name, email, phone, event } = req.body;

    // Basic presence validation (schema also validates, this gives faster feedback)
    if (!name || !email || !phone || !event) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, email, phone, event) are required.",
      });
    }

    const registration = await Registration.create({ name, email, phone, event });

    return res.status(201).json({
      success: true,
      message: "Registration successful!",
      data: registration,
    });
  } catch (error) {
    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }

    console.error("Error creating registration:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};

/**
 * @desc    Get all registrations (optionally filter by event)
 * @route   GET /api/registrations
 * @access  Public (in production, protect this route for admins)
 */
const getRegistrations = async (req, res) => {
  try {
    const { event } = req.query;
    const filter = event && event !== "All" ? { event } : {};

    const registrations = await Registration.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    console.error("Error fetching registrations:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};

/**
 * @desc    Delete a registration by ID
 * @route   DELETE /api/registrations/:id
 * @access  Public (in production, protect this route for admins)
 */
const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;

    const registration = await Registration.findById(id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found.",
      });
    }

    await registration.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Registration deleted successfully.",
    });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({
        success: false,
        message: "Invalid registration ID.",
      });
    }

    console.error("Error deleting registration:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};

module.exports = {
  createRegistration,
  getRegistrations,
  deleteRegistration,
};
