import { Calendar, Badge } from "antd";
import { useEffect, useState } from "react";

export default function DoctorCalendar() {
  const [sessions, setSessions] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("https://bookingbackend-dxfp.onrender.com/api/sessions/YOUR_DOCTOR_ID", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setSessions(data));
  }, [token]);

  const dateCellRender = (value) => {
    const dateStr = value.format("YYYY-MM-DD");
    const listData = sessions.filter(s => s.date === dateStr);
    return (
      <ul>
        {listData.map(s => (
          <li key={s._id}>
            <Badge status="success" text={`${s.startTime}-${s.endTime} ${s.patientId?.name}`} />
          </li>
        ))}
      </ul>
    );
  };

  return <Calendar dateCellRender={dateCellRender} />;
}
