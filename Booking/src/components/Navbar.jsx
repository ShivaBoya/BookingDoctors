import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white flex justify-between items-center px-6 py-4 shadow-md">
      <div className="flex items-center space-x-6">
        <Link to="/doctors" className="hover:text-yellow-400 font-medium">
          Doctors
        </Link>
        {role === "doctor" && (
          <Link to="/calendar" className="hover:text-yellow-400 font-medium">
            My Calendar
          </Link>
        )}
        {token && (
          <Link to="/mysessions" className="hover:text-yellow-400 font-medium">
            My Sessions
          </Link>
        )}
      </div>

      <div className="flex items-center space-x-4">
        {!token ? (
          <>
            <Link to="/login" className="hover:text-yellow-400 font-medium">
              Login
            </Link>
            <Link to="/signup" className="hover:text-yellow-400 font-medium">
              Signup
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
