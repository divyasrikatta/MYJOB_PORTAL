import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextField, MenuItem, Select, FormControl, IconButton } from "@mui/material";
import { ArrowForward, Close, AddCircleOutline, Facebook, Twitter, Instagram, YouTube ,Work} from "@mui/icons-material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SetupProgress from "@/components/myjob/SetupProgress";
import SetupTabs from "@/components/myjob/SetupTabs";
import "./SocialMedia.css";

const SocialMedia = () => {
  const navigate = useNavigate();
  const [socialLinks, setSocialLinks] = useState([
    { id: 1, platform: "Facebook", url: "" },
    { id: 2, platform: "Twitter", url: "" },
    { id: 3, platform: "Instagram", url: "" },
    { id: 4, platform: "Youtube", url: "" },
  ]);

  const handleNext = () => {
    navigate("/setup/contact");
  };

  const handlePrevious = () => {
    navigate("/setup/founding-info");
  };

  const handleAddLink = () => {
    setSocialLinks([
      ...socialLinks,
      { id: Date.now(), platform: "Facebook", url: "" },
    ]);
  };

  const handleRemoveLink = (id) => {
    setSocialLinks(socialLinks.filter((link) => link.id !== id));
  };

  const handlePlatformChange = (id, platform) => {
    setSocialLinks(
      socialLinks.map((link) =>
        link.id === id ? { ...link, platform } : link
      )
    );
  };

  const handleUrlChange = (id, url) => {
    setSocialLinks(
      socialLinks.map((link) => (link.id === id ? { ...link, url } : link))
    );
  };

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case "Facebook":
        return <Facebook className="platform-icon facebook" />;
      case "Twitter":
        return <Twitter className="platform-icon twitter" />;
      case "Instagram":
        return <Instagram className="platform-icon instagram" />;
      case "Youtube":
        return <YouTube className="platform-icon youtube" />;
      default:
        return <Facebook className="platform-icon" />;
    }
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
          <SetupProgress percentage={50} />
        </div>

        <SetupTabs />

        <div className="form-container">
          {socialLinks.map((link, index) => (
            <div key={link.id} className="social-link-row">
              <label className="field-label">Social Link {index + 1}</label>
              <div className="social-link-inputs">
                <FormControl className="platform-select">
                  <Select
                    value={link.platform}
                    onChange={(e) => handlePlatformChange(link.id, e.target.value)}
                    startAdornment={getPlatformIcon(link.platform)}
                    className="select-field"
                  >
                    <MenuItem value="Facebook">
                       Facebook
                    </MenuItem>
                    <MenuItem value="Twitter">
                       Twitter
                    </MenuItem>
                    <MenuItem value="Instagram">
                       Instagram
                    </MenuItem>
                    <MenuItem value="Youtube">
                       Youtube
                    </MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  variant="outlined"
                  value={link.url}
                  onChange={(e) => handleUrlChange(link.id, e.target.value)}
                  placeholder="Profile link/url..."
                  className="text-field url-input"
                />

                <IconButton
                  onClick={() => handleRemoveLink(link.id)}
                  className="remove-button"
                  aria-label="Remove social link"
                >
                  <Close />
                </IconButton>
              </div>
            </div>
          ))}

          <Button
            variant="outlined"
            startIcon={<AddCircleOutline />}
            onClick={handleAddLink}
            className="add-link-button"
            fullWidth
          >
            Add New Social Link
          </Button>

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

export default SocialMedia;
