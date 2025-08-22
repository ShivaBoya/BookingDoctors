import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DoctorDirectory from "./pages/DoctorDirectory";
import DoctorProfile from "./pages/DoctorProfile";
import MySessions from "./pages/MySessions";
import DoctorCalendar from "./pages/DoctorCalendar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/doctors" element={<DoctorDirectory />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/mysessions" element={<MySessions />} />
        <Route path="/calendar" element={<DoctorCalendar />} />
      </Routes>
    </Router>
  );
}

export default App;
