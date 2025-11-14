import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar bg-primary text-primary-content shadow-lg">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl">
          🏥 Doctor Appointment System
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/" className={`flex items-center ${location.pathname === "/" ? "active" : ""}`}>
              <HomeIcon className="mr-1" size={18} /> Home
            </Link>
          </li>
          <li>
            <Link to="/book" className={`flex items-center ${location.pathname === "/book" ? "active" : ""}`}>
              <CalendarPlus className="mr-1" size={18} /> Book Appointment
            </Link>
          </li>
          <li>
            <Link to="/appointments" className={`flex items-center ${location.pathname === "/appointments" ? "active" : ""}`}>
              <CalendarCheck className="mr-1" size={18} /> Appointments
            </Link>
          </li>
        </ul>
        <label className="toggle text-base-content">
  <input type="checkbox" value="dark" className="theme-controller" />

  <svg aria-label="sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></g></svg>

  <svg aria-label="moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></g></svg>

</label>
      </div>
    </div>
  );
}
