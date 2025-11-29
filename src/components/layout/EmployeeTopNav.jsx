import { Link, useLocation } from "react-router-dom";
import { Phone } from "@mui/icons-material";
import "./EmployeeTopNav.css";

const quickLinks = [
  { label: "Home", to: "/find-employers/home" },
  { label: "Find Candidates", to: "/overview" },
  { label: "Dashboard", to: "/find-employers/dashboard/overview" },
  { label: "MyJob", to: "find-employers/my-jobs" },
  { label: "Applications", to: "/find-employers/applications" },
  { label: "Customer Supports", to: "/find-employers/supports" },
];

export default function EmployeeTopNav() {
  const location = useLocation();

  return (
    <>
      <div className="top-header" role="navigation" aria-label="Global quick links">
        <div className="container">
          <nav className="top-links">
            {quickLinks.map((link) => {
              const normalizedPath = location.pathname.replace(/\/$/, "");
              const normalizedTarget = link.to.replace(/\/$/, "");
              const isActive =
                normalizedPath === normalizedTarget ||
                normalizedPath.startsWith(`${normalizedTarget}/`);

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`top-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          
          <div className="top-right">
            <span className="topnav-phone" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone fontSize="small" />
              +1-202-555-0178
            </span>
            <select className="lang-select" aria-label="Select language" defaultValue="en">
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
}