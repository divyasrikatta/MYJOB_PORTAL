import { Link, useLocation } from "react-router-dom";
import { Phone } from "@mui/icons-material";
import "./TopNav.css";

export default function TopNav() {
  const location = useLocation();

  return (
    <div className="top-header">
      <div className="container">
        <nav className="top-links">
          <Link to="/home" className={location.pathname === "/home" ? "top-link active" : "top-link"}>
            Home
          </Link>
          <Link to="/find-job" className={location.pathname === "/find-job" ? "top-link active" : "top-link"}>
            Find Job
          </Link>
          <Link to="/find-employers/dashboard/overview" className={location.pathname === "/find-employers/dashboard/overview" ? "top-link active" : "top-link"}>
            Find Employers
          </Link>
          <Link to="/overview" className={location.pathname === "/overview" ? "top-link active" : "top-link"}>
            Dashboard
          </Link>
          <Link to="/topnav-job-alerts" className={location.pathname === "/topnav-job-alerts" ? "top-link active" : "top-link"}>
            Job Alerts
          </Link>
          <Link to="/support" className={location.pathname === "/support" ? "top-link active" : "top-link"}>
            Customer Support
          </Link>
        </nav>
        
        <div className="top-right">
          <span className="topnav-phone">
            <Phone fontSize="small" />
            +1-202-555-0178
          </span>
          <select className="lang-select" defaultValue="en">
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>
    </div>
  );
}