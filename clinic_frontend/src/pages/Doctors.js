import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate , Link} from "react-router-dom";
import "../styles/Login.css"; 

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patient_name: "",
    age: "",
    appointment_date: "",
    doctor: "",
    doctor_name: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/doctors/")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleBook = async () => {
    if (!form.doctor) {
      setError("Please select a doctor first");
      return;
    }
    try {
      await API.post(
        "/appointments/create/",
        {
          patient_name: form.patient_name,
          age: form.age,
          appointment_date: form.appointment_date,
          doctor: form.doctor,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
        }
      );
      setError("");
      setForm({
        patient_name: "",
        age: "",
        appointment_date: "",
        doctor: "",
        doctor_name: "",
      });
      navigate("/appointments");
    } catch (err) {
      if (err.response && err.response.status === 400) {
        const messages = Object.entries(err.response.data)
          .map(([key, val]) => `${key}: ${val}`)
          .join("\n");
        setError(messages);
      } else {
        setError("Something went wrong while booking the appointment");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Doctors</h2>
        <ul className="doctor-list">
          {doctors.map((doc) => (
            <li key={doc.id} className="doctor-item">
              <span>
                {doc.name} - {doc.speciality}
              </span>
              <button
                className="login-button"
                style={{
                  background:
                    form.doctor === doc.id ? "lightgreen" : "var(--primary)",
                }}
                onClick={() => {
                  setForm({ ...form, doctor: doc.id, doctor_name: doc.name });
                  setError("");
                }}
              >
                {form.doctor === doc.id ? "Selected" : "Book"}
              </button>
            </li>
          ))}
        </ul>

        <h3 className="login-title">Book Appointment</h3>
        {form.doctor_name && (
          <p>
            Selected Doctor: <strong>{form.doctor_name}</strong>
          </p>
        )}
        <input
          className="login-input"
          placeholder="Patient Name"
          value={form.patient_name}
          onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
        />
        <input
          className="login-input"
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          className="login-input"
          placeholder="Appointment Date"
          type="date"
          value={form.appointment_date}
          onChange={(e) =>
            setForm({ ...form, appointment_date: e.target.value })
          }
        />
        <button className="login-button" onClick={handleBook}>
          Submit
        </button>
        {error && (
          <pre className="login-error" style={{ whiteSpace: "pre-wrap" }}>
            {error}
          </pre>
        )}

             <p className="login-register-text">
           Go to appointment list?{" "}
          <Link className="login-link" to="/appointments">
            Click here
          </Link>
          </p>
      </div>

    </div>
  );
}

export default Doctors;
