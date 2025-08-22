import { useEffect, useState } from "react";

export default function MySessions() {
  const [sessions, setSessions] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`https://bookingbackend-dxfp.onrender.com/api/sessions/YOUR_USER_ID`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setSessions(data));
  }, [token]);

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>My Sessions</h2>
      <ul>
        {sessions.map(s => (
          <li key={s._id}>
            {s.date} {s.startTime}-{s.endTime} with {s.doctorId?.name || s.patientId?.name} [{s.status}]
          </li>
        ))}
      </ul>
    </div>
  );
}
