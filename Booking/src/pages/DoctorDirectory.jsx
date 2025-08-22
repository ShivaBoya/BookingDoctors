import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DoctorDirectory() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("https://bookingbackend-dxfp.onrender.com/api/doctors");
        if (!res.ok) throw new Error("Failed to fetch doctors");
        const data = await res.json();
        setDoctors(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading doctors...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Doctor Directory</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {doctors.map((d) => (
          <div
            key={d._id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-200 bg-white flex flex-col items-center"
          >
            <img
              src={d.photoUrl || "https://via.placeholder.com/100"}
              alt={d.userId.name}
              className="w-24 h-24 rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-2 text-center">{d.userId.name}</h3>
            <p className="text-sm text-gray-600 mb-1 text-center">
              <span className="font-medium">Specialties:</span> {d.specialties.join(", ")}
            </p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-medium">Rating:</span> {d.avgRating || "N/A"}
            </p>
            <Link
              to={`/doctor/${d.userId._id}`}
              className="mt-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
