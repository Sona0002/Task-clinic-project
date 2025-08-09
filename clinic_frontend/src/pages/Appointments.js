import React, { useEffect, useState } from "react";
import API from "../api";
import "../styles/Appointments.css";
import { Link } from "react-router-dom";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [date, setDate] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/appointments/")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Error fetching appointments:", err));

    API.get("/doctors/")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  const handleBook = async () => {
    if (!selectedDoctor) {
      setError("Please select a doctor before booking");
      return;
    }
    try {
      const res = await API.post(
        "/appointments/create/",
        {
          patient_name: patientName,
          age: age,
          appointment_date: date,
          doctor: selectedDoctor,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
        }
      );
      setAppointments([...appointments, res.data]);
      setPatientName("");
      setAge("");
      setDate("");
      setSelectedDoctor("");
      setError("");
    } catch (err) {
      console.error(err.response?.data);
      setError("Error booking appointment");
    }
  };

  return (
    <div className="appointments-container">
      <h2 className="section-title">My Appointments</h2>
      <ul className="appointments-list">
        {appointments.map((a) => (
          <li key={a.id} className="appointment-item">
            {a.patient_name} - {a.doctor_name} on {a.appointment_date}
          </li>
        ))}
      </ul>

      <h3 className="section-title">Book Appointment</h3>
      {error && <p className="error-message">{error}</p>}

      <select
        className="form-input"
        value={selectedDoctor}
        onChange={(e) => setSelectedDoctor(e.target.value)}
      >
        <option value="">Select Doctor</option>
        {doctors.map((doc) => (
          <option key={doc.id} value={doc.id}>
            {doc.name} - {doc.speciality}
          </option>
        ))}
      </select>

      <input
        className="form-input"
        placeholder="Patient Name"
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
      />
      <input
        className="form-input"
        placeholder="Age"
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        className="form-input"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button className="submit-button" onClick={handleBook}>
        Submit
      </button>
              <p className="login-register-text">
           Go back to doctor's list?{" "}
          <Link className="login-link" to="/doctors">
            Click here
          </Link>
        </p>
    </div>
  );
}

export default Appointments;
