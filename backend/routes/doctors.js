const express = require("express");
const router = express.Router();
const doctorModel = require("../models/doctorModel");

// Get all doctors
router.get("/", (req, res) => {
  doctorModel.getAllDoctors((err, doctors) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(doctors);
  });
});

// Get doctor by ID
router.get("/:id", (req, res) => {
  doctorModel.getDoctorById(req.params.id, (err, doctor) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.json(doctor);
  });
});

// Create a new doctor
router.post("/", (req, res) => {
  const { name, specialization, fee } = req.body;
  
  if (!name || !specialization || !fee) {
    return res.status(400).json({ error: "All fields are required" });
  }
  
  doctorModel.createDoctor({ name, specialization, fee }, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, name, specialization, fee });
  });
});

// Update a doctor
router.put("/:id", (req, res) => {
  const { name, specialization, fee } = req.body;
  
  if (!name || !specialization || !fee) {
    return res.status(400).json({ error: "All fields are required" });
  }
  
  doctorModel.updateDoctor(req.params.id, { name, specialization, fee }, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Doctor not found" });
    res.json({ message: "Doctor updated successfully" });
  });
});

// Delete a doctor
router.delete("/:id", (req, res) => {
  doctorModel.deleteDoctor(req.params.id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: "Doctor not found" });
    res.json({ message: "Doctor deleted successfully" });
  });
});

module.exports = router;
