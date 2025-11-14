const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointmentsModel");

// Get all appointments
router.get("/", (req, res) => {
  Appointment.getAll((err, appointments) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(appointments);
  });
});

// Get appointment by ID
router.get("/:id", (req, res) => {
  Appointment.getById(req.params.id, (err, appointment) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!appointment) return res.status(404).json({ error: "Appointment not found" });
    res.json(appointment);
  });
});

// Create new appointment
router.post("/", (req, res) => {
  Appointment.create(req.body, (err) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Appointment booked successfully" });
  });
});

// Delete appointment
router.delete("/:id", (req, res) => {
  Appointment.delete(req.params.id, function(err) {
    if (err) return res.status(500).json({ error: "Database error" });
    if (this.changes === 0) return res.status(404).json({ error: "Appointment not found" });
    res.json({ message: "Appointment deleted successfully" });
  });
});

module.exports = router;
