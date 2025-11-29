import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextField, MenuItem, Select, FormControl } from "@mui/material";
import { ArrowForward, Link as LinkIcon, Work } from "@mui/icons-material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SetupProgress from "@/components/myjob/SetupProgress";
import SetupTabs from "@/components/myjob/SetupTabs";
import "./FoundingInfo.css";

const FoundingInfo = () => {
  const navigate = useNavigate();
  const [orgType, setOrgType] = useState("");
  const [industryType, setIndustryType] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [establishment, setEstablishment] = useState("");
  const [website, setWebsite] = useState("");
  const [vision, setVision] = useState("");

  const handleNext = () => {
    navigate("/setup/social-media");
  };

  const handlePrevious = () => {
    navigate("/setup/company-info");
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
          <SetupProgress percentage={25} />
        </div>

        <SetupTabs />

        <div className="form-container">
          <div className="form-grid">
            <div className="form-field">
              <label className="field-label">Organization Type</label>
              <FormControl fullWidth>
                <Select
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value)}
                  displayEmpty
                  className="select-field"
                >
                  <MenuItem value="">Select...</MenuItem>
                  <MenuItem value="private">Private Company</MenuItem>
                  <MenuItem value="public">Public Company</MenuItem>
                  <MenuItem value="nonprofit">Non-Profit</MenuItem>
                  <MenuItem value="government">Government</MenuItem>
                </Select>
              </FormControl>
            </div>

            <div className="form-field">
              <label className="field-label">Industry Types</label>
              <FormControl fullWidth>
                <Select
                  value={industryType}
                  onChange={(e) => setIndustryType(e.target.value)}
                  displayEmpty
                  className="select-field"
                >
                  <MenuItem value="">Select...</MenuItem>
                  <MenuItem value="technology">Technology</MenuItem>
                  <MenuItem value="finance">Finance</MenuItem>
                  <MenuItem value="healthcare">Healthcare</MenuItem>
                  <MenuItem value="education">Education</MenuItem>
                  <MenuItem value="retail">Retail</MenuItem>
                </Select>
              </FormControl>
            </div>

            <div className="form-field">
              <label className="field-label">Team Size</label>
              <FormControl fullWidth>
                <Select
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  displayEmpty
                  className="select-field"
                >
                  <MenuItem value="">Select...</MenuItem>
                  <MenuItem value="1-10">1-10</MenuItem>
                  <MenuItem value="11-50">11-50</MenuItem>
                  <MenuItem value="51-200">51-200</MenuItem>
                  <MenuItem value="201-500">201-500</MenuItem>
                  <MenuItem value="500+">500+</MenuItem>
                </Select>
              </FormControl>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label className="field-label">Year of Establishment</label>
              <TextField
                fullWidth
                type="date"
                variant="outlined"
                value={establishment}
                onChange={(e) => setEstablishment(e.target.value)}
                placeholder="dd/mm/yyyy"
                className="text-field"
              />
            </div>

            <div className="form-field">
              <label className="field-label">Company Website</label>
              <TextField
                fullWidth
                variant="outlined"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="Website url..."
                InputProps={{
                  startAdornment: <LinkIcon className="input-icon" />,
                }}
                className="text-field"
              />
            </div>
          </div>

          <section className="form-section">
            <label className="field-label">Company Vision</label>
            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              placeholder="Tell us about your company vision..."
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
              onClick={handleNext}
              className="primary-button"
            >
              Save & Next
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FoundingInfo;
