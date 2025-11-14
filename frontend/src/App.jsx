import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import Navbar from "./components/Navbar"; // Import Navbar

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* Render Navbar here */}
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/appointments" element={<MyAppointments />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
