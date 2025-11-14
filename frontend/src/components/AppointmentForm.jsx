import { useState, useEffect } from "react";
import axios from "axios";

export default function AppointmentForm({ doctor, onClose }) {
  const [form, setForm] = useState({
    patientName: "",
    doctor: doctor ? doctor.name : "",
    date: "",
    time: "",
    reason: "", // Added reason field
  });

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/doctors");
      setDoctors(response.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/appointments", form);
      alert(response.data.message);
      onClose(); // Close modal on successful booking
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Failed to book appointment");
    }
  };

  return (
    <form onSubmit={submitForm} className="card bg-base-200 p-6 shadow w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">Book Appointment with {doctor ? doctor.name : "Selected Doctor"}</h2>
      <div className="form-control mb-2">
        <label className="label">Patient Name</label>
        <input
          type="text"
          name="patientName"
          className="input input-bordered"
          value={form.patientName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-control mb-2">
        <label className="label">Doctor</label>
        <select
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
          className="select select-bordered"
          disabled={loading || doctor} // Disable if doctor prop is provided
        >
          {doctor ? (
            <option value={doctor.name}>{doctor.name} - {doctor.specialization} (₹{doctor.fee})</option>
          ) : (
            <>
              <option value="">
                {loading ? "Loading doctors..." : "Select Doctor"}
              </option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.name}>
                  {doc.name} - {doc.specialization} (₹{doc.fee})
                </option>
              ))}
            </>
          )}
        </select>
      </div>

      <div className="form-control mb-2">
        <label className="label">Date</label>
        <input
          type="date"
          name="date"
          className="input input-bordered"
          value={form.date}
          onChange={handleChange}
        />
      </div>

      <div className="form-control mb-4">
        <label className="label">Time</label>
        <input
          type="time"
          name="time"
          className="input input-bordered"
          value={form.time}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-control mb-4">
        <label className="label">Reason for Appointment</label>
        <textarea
          name="reason"
          className="textarea textarea-bordered"
          value={form.reason}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <button type="submit" className="btn btn-primary w-full">
        Submit
      </button>
    </form>
  );
}
