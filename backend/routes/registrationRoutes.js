const express = require("express");
const router = express.Router();
const {
  createRegistration,
  getRegistrations,
  deleteRegistration,
} = require("../controllers/registrationController");

// POST /api/register        -> create a new registration
router.post("/register", createRegistration);

// GET /api/registrations    -> fetch all registrations (supports ?event= filter)
router.get("/registrations", getRegistrations);

// DELETE /api/registrations/:id -> delete a registration
router.delete("/registrations/:id", deleteRegistration);

module.exports = router;
