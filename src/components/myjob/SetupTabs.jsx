import { Person, Business, Language, ContactMail } from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import "./SetupTabs.css";

const tabs = [
  { icon: <Person />, label: "Company Info", path: "/setup/company-info" },
  { icon: <Business />, label: "Founding Info", path: "/setup/founding-info" },
  { icon: <Language />, label: "Social Media Profile", path: "/setup/social-media" },
  { icon: <ContactMail />, label: "Contact", path: "/setup/contact" },
];

const SetupTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="setup-tabs">
      {tabs.map((tab) => {
        const active = isActive(tab.path);
        return (
          <button
            key={tab.path}
            className={`setup-tab ${active ? "setup-tab-active" : ""}`}
            onClick={() => navigate(tab.path)}
          >
            <span className="setup-tab-icon">{tab.icon}</span>
            <span className="setup-tab-label">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default SetupTabs;
