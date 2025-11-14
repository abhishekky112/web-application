const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./appointments.db", (err) => {
  if (err) console.log("Database error:", err);
  else console.log("SQLite Connected");
});

db.run(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patientName TEXT,
    doctor TEXT,
    date TEXT,
    time TEXT
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialization TEXT NOT NULL,
    fee INTEGER NOT NULL
  )
`);

// Seed initial doctor data if table is empty
db.get("SELECT COUNT(*) as count FROM doctors", (err, row) => {
  if (!err && row.count === 0) {
    const doctors = [
      { name: "Dr. Amit Kumar", specialization: "Cardiologist", fee: 400 },
      { name: "Dr. Priya Singh", specialization: "Dermatologist", fee: 300 },
      { name: "Dr. Rohan Patel", specialization: "Orthopedic", fee: 500 }
    ];
    
    const stmt = db.prepare("INSERT INTO doctors (name, specialization, fee) VALUES (?, ?, ?)");
    doctors.forEach(doc => {
      stmt.run(doc.name, doc.specialization, doc.fee);
    });
    stmt.finalize();
    console.log("Seeded initial doctor data");
  }
});

module.exports = db;
