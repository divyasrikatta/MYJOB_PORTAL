import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { CheckCircle, ArrowForward, Work } from "@mui/icons-material";
import Navbar from "../Navbar";
import Footer from "../Footer";
import SetupProgress from "../myjob/SetupProgress";
import "./SetupComplete.css";

const SetupComplete = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Navbar />
      
      <div className="content-wrapper">
      <div className="content-header">
          <div className="header-brand">
            <Work className="brand-icon" />
            <span className="brand-name">MyJob</span>
          </div>
          <SetupProgress percentage={100} />
        </div>

        <div className="complete-container">
          <div className="success-icon-wrapper">
            <CheckCircle className="success-icon" />
          </div>

          <h1 className="success-title">
            🎉 Congratulations, You profile is 100% complete!
          </h1>

          <p className="success-description">
            Donec hendrerit, ante mattis pellentesque eleifend, tortor urna
            malesuada ante, eget aliquam nulla augue hendrerit ligula. Nunc
            mauris arcu, mattis sed sem vitae.
          </p>

          <div className="success-buttons">
            <Button
              variant="outlined"
              onClick={() => navigate("/")}
              className="view-dashboard-button"
            >
              View Dashboard
            </Button>
            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={() => navigate("/")}
              className="post-job-button"
            >
              Post Job
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SetupComplete;
