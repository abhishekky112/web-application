const db = require("../database");

const getAllDoctors = (callback) => {
  db.all("SELECT * FROM doctors", [], callback);
};

const getDoctorById = (id, callback) => {
  db.get("SELECT * FROM doctors WHERE id = ?", [id], callback);
};

const createDoctor = (doctor, callback) => {
  db.run(
    "INSERT INTO doctors (name, specialization, fee) VALUES (?, ?, ?)",
    [doctor.name, doctor.specialization, doctor.fee],
    callback
  );
};

const updateDoctor = (id, doctor, callback) => {
  db.run(
    "UPDATE doctors SET name = ?, specialization = ?, fee = ? WHERE id = ?",
    [doctor.name, doctor.specialization, doctor.fee, id],
    callback
  );
};

const deleteDoctor = (id, callback) => {
  db.run("DELETE FROM doctors WHERE id = ?", [id], callback);
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor
};
