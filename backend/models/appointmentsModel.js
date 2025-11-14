const db = require("../database");

exports.create = (data, callback) => {
  const { patientName, doctor, date, time } = data;

  db.run(
    "INSERT INTO appointments (patientName, doctor, date, time) VALUES (?, ?, ?, ?)",
    [patientName, doctor, date, time],
    callback
  );
};

exports.getAll = (callback) => {
  db.all(
    `SELECT 
      a.id, 
      a.patientName, 
      a.date, 
      a.time, 
      d.name AS doctorName, 
      d.specialization AS doctorSpecialization, 
      d.fee AS doctorFee
    FROM appointments a
    JOIN doctors d ON a.doctor = d.name
    ORDER BY a.date DESC, a.time DESC`,
    [],
    callback
  );
};

exports.getById = (id, callback) => {
  db.get("SELECT * FROM appointments WHERE id = ?", [id], callback);
};

exports.delete = (id, callback) => {
  db.run("DELETE FROM appointments WHERE id = ?", [id], callback);
};
