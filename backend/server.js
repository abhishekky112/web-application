const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const appointmentRoutes = require("./routes/appointments");
const doctorRoutes = require("./routes/doctors");

app.use("/appointments", appointmentRoutes);
app.use("/doctors", doctorRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
