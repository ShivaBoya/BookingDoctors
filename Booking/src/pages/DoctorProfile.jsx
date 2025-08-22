import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState({});
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  useEffect(() => {
    fetch(`https://bookingbackend-dxfp.onrender.com/api/doctors/${id}`)
      .then(res => res.json())
      .then(data => setDoctor(data));
  }, [id]);

  const handleBooking = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      body: JSON.stringify({ doctorId: id, date, startTime, endTime })
    });
    const data = await res.json();
    if(data._id) alert("Session booked successfully!");
    else alert(data.message);
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>{doctor.userId?.name}</h2>
      <img src={doctor.photoUrl} alt="" width={150}/>
      <p>Specialties: {doctor.specialties?.join(", ")}</p>
      <p>Experience: {doctor.experienceYears} years</p>
      <p>About: {doctor.about}</p>
      <p>Rating: {doctor.avgRating}</p>

      <h3>Book Session</h3>
      <input type="date" value={date} onChange={e=>setDate(e.target.value)}/>
      <input type="time" value={startTime} onChange={e=>setStartTime(e.target.value)}/>
      <input type="time" value={endTime} onChange={e=>setEndTime(e.target.value)}/>
      <button onClick={handleBooking}>Book</button>
    </div>
  );
}
