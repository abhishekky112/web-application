import React, { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, Clock, User, Stethoscope, DollarSign, FileText } from "lucide-react";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get("/api/appointments");
      setAppointments(response.data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-primary">Appointments</h1>
      {appointments.length === 0 ? (
        <p className="text-center text-lg text-gray-600">No appointments booked yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="card w-full bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="card-body">
                <h2 className="card-title text-2xl text-secondary mb-2">
                  <Stethoscope className="inline-block mr-2" size={24} />
                  Appointment with Dr. {appointment.doctorName}
                </h2>
                <p className="text-lg flex items-center mb-1">
                  <User className="inline-block mr-2 text-accent" size={18} />
                  <strong>Patient:</strong> {appointment.patientName}
                </p>
                <p className="text-lg flex items-center mb-1">
                  <Stethoscope className="inline-block mr-2 text-accent" size={18} />
                  <strong>Specialization:</strong> {appointment.doctorSpecialization}
                </p>
                <p className="text-lg flex items-center mb-1">
                  <DollarSign className="inline-block mr-2 text-accent" size={18} />
                  <strong>Fee:</strong> ₹{appointment.doctorFee}
                </p>
                <p className="text-lg flex items-center mb-1">
                  <Calendar className="inline-block mr-2 text-accent" size={18} />
                  <strong>Date:</strong> {new Date(appointment.date).toLocaleDateString()}
                </p>
                <p className="text-lg flex items-center mb-1">
                  <Clock className="inline-block mr-2 text-accent" size={18} />
                  <strong>Time:</strong> {appointment.time}
                </p>
                <p className="text-lg flex items-center">
                  <FileText className="inline-block mr-2 text-accent" size={18} />
                  <strong>Reason:</strong> {appointment.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
