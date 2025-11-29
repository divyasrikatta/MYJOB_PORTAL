import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextField, MenuItem, Select, FormControl } from "@mui/material";
import { ArrowForward, Email, Work } from "@mui/icons-material";
import Navbar from "../Navbar";
import Footer from "../myjob/Footer";
import SetupProgress from "../myjob/SetupProgress";
import SetupTabs from "../myjob/SetupTabs";
import "./Contact.css";

const Contact = () => {
  const navigate = useNavigate();
  const [mapLocation, setMapLocation] = useState("");
  const [countryCode, setCountryCode] = useState("+880");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleFinish = () => {
    navigate("/setup/complete");
  };

  const handlePrevious = () => {
    navigate("/setup/social-media");
  };

  return (
    <div className="page-container">
      <Navbar />
      
      <div className="content-wrapper">
         <div className="content-header">
          <div className="header-brand">
            <Work className="brand-icon" />
            <span className="brand-name">MyJob</span>
          </div>
          <SetupProgress percentage={75} />
        </div>
        <SetupTabs />

        <div className="form-container">
          <section className="form-section">
            <label className="field-label">Map Location</label>
            <TextField
              fullWidth
              variant="outlined"
              value={mapLocation}
              onChange={(e) => setMapLocation(e.target.value)}
              placeholder="Enter location"
              className="text-field"
            />
          </section>

          <section className="form-section">
            <label className="field-label">Phone</label>
            <div className="phone-input-group">
              <FormControl className="country-code-select">
                <Select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="select-field"
                >
                  <MenuItem value="+880">🇧🇩 +880</MenuItem>
                  <MenuItem value="+1">🇺🇸 +1</MenuItem>
                  <MenuItem value="+44">🇬🇧 +44</MenuItem>
                  <MenuItem value="+91">🇮🇳 +91</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                variant="outlined"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number.."
                className="text-field phone-number-input"
              />
            </div>
          </section>

          <section className="form-section">
            <label className="field-label">Email</label>
            <TextField
              fullWidth
              variant="outlined"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              InputProps={{
                startAdornment: <Email className="input-icon" />,
              }}
              className="text-field"
            />
          </section>

          <div className="button-group">
            <Button
              variant="contained"
              onClick={handlePrevious}
              className="secondary-button"
            >
              Previous
            </Button>
            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={handleFinish}
              className="primary-button"
            >
              Finish Editing
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
