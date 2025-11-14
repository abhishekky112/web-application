import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "./Modal";
import AppointmentForm from "./AppointmentForm";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/doctors");
      setDoctors(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching doctors:", err);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
    fetchDoctors(); // Refresh doctors list after booking
  };

  if (loading) {
    return <div className="text-center p-4">Loading doctors...</div>;
  }

  if (error) {
    return <div className="text-center p-4 text-error">Error: {error}</div>;
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {doctors.length === 0 ? (
        <div className="text-center p-4">No doctors available</div>
      ) : (
        doctors.map((doc) => (
          <div key={doc.id} className="card w-96 bg-base-300 outline-black outline-1 hover:oultline-2 hover:outline-black shadow-xl">
            <div className="card-body">
              <h2 className="card-title">{doc.name}</h2>
              <p>Specialization: {doc.specialization}</p>
              <p>Consultation Fee: ₹{doc.fee}</p>
              <div className="card-actions justify-end">
                <button className="btn btn-primary" onClick={() => openModal(doc)}>
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <AppointmentForm doctor={selectedDoctor} onClose={closeModal} />
      </Modal>
    </div>
  );
}
