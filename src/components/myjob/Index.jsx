import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./Index.css";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="index-container">
      <Navbar />
      
      <main className="index-content">
        <div className="hero-section">
          <h1 className="hero-title">Welcome to MyJob</h1>
          <p className="hero-description">
            Complete your company profile setup to start posting jobs and finding the perfect candidates for your team.
          </p>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            onClick={() => navigate("/setup/company-info")}
            className="hero-button"
          >
            Start Setup
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
