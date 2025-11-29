import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import { CloudUpload, ArrowForward, Work } from "@mui/icons-material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SetupProgress from "@/components/myjob/SetupProgress";
import SetupTabs from "@/components/myjob/SetupTabs";
import "./CompanyInfo.css";

const CompanyInfo = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const [aboutUs, setAboutUs] = useState("");
  const [logoPreview, setLogoPreview] = useState("");
  const [bannerPreview, setBannerPreview] = useState("");

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setLogoPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setBannerPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    navigate("/setup/founding-info");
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
          <SetupProgress percentage={0} />
        </div>

        <SetupTabs />

        <div className="form-container">
          <section className="form-section">
            <h2 className="section-title">Logo & Banner Image</h2>
            
            <div className="upload-row">
              <div className="upload-field">
                <label className="upload-label">Upload document</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  id="logo-upload"
                  className="file-input"
                />
                <label htmlFor="logo-upload" className="upload-box">
                  {logoPreview ? (
                    <img src={logoPreview} alt="Logo preview" className="image-preview" />
                  ) : (
                    <>
                      <CloudUpload className="upload-icon" />
                      <p className="upload-text">
                        <strong>Browse photo</strong> or drop here
                      </p>
                      <p className="upload-hint">
                        A photo larger than 400 pixels work best. Max photo size 5 MB.
                      </p>
                    </>
                  )}
                </label>
              </div>

              <div className="upload-field">
                <label className="upload-label">Banner Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBannerUpload}
                  id="banner-upload"
                  className="file-input"
                />
                <label htmlFor="banner-upload" className="upload-box">
                  {bannerPreview ? (
                    <img src={bannerPreview} alt="Banner preview" className="image-preview banner-preview" />
                  ) : (
                    <>
                      <CloudUpload className="upload-icon" />
                      <p className="upload-text">
                        <strong>Browse photo</strong> or drop here
                      </p>
                      <p className="upload-hint">
                        Banner images optical dimension 1520×400. Supported format JPEG, PNG. Max photo size 5 MB.
                      </p>
                    </>
                  )}
                </label>
              </div>
            </div>
          </section>

          <section className="form-section">
            <label className="field-label">Company name</label>
            <TextField
              fullWidth
              variant="outlined"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Enter company name"
              className="text-field"
            />
          </section>

          <section className="form-section">
            <label className="field-label">About Us</label>
            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              value={aboutUs}
              onChange={(e) => setAboutUs(e.target.value)}
              placeholder="Write down about your company here. Let the candidate know who we are..."
              className="text-field"
            />
          </section>

          <div className="button-group">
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

export default CompanyInfo;
