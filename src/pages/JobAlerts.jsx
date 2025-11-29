import { Box, Typography, Button, Pagination } from "@mui/material";
import { Edit as EditIcon } from "@mui/icons-material";
import JobCard from "../components/JobCard";
import './JobAlerts.css';

const jobAlerts = [
  {
    id: "1",
    title: "Technical Support Specialist",
    company: "Google",
    logo: "#EA4335",
    location: "Idaho, USA",
    salary: "$15K-$20K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
  },
  {
    id: "2",
    title: "UI/UX Designer",
    company: "YouTube",
    logo: "#FF0000",
    location: "Minnesota, USA",
    salary: "$10K-$15K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
  },
  {
    id: "3",
    title: "Front End Developer",
    company: "Reddit",
    logo: "#FF4500",
    location: "Mymensingh, Bangladesh",
    salary: "$10K-$15K",
    type: "Internship",
    timeRemaining: "4 Days Remaining",
  },
  {
    id: "4",
    title: "Marketing Officer",
    company: "Dropbox",
    logo: "#0061FF",
    location: "Montana, USA",
    salary: "$50K-$60K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
  },
  {
    id: "5",
    title: "Networking Engineer",
    company: "Instagram",
    logo: "#E4405F",
    location: "Michigan, USA",
    salary: "$5K-$10K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
  },
  {
    id: "6",
    title: "Senior UX Designer",
    company: "Slack",
    logo: "#4A154B",
    location: "United Kingdom of Great Britain",
    salary: "$30K-$35K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
    
  },
];

export default function JobAlerts() {
  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h4" className="page-title">
          Job Alerts (9 new jobs)
        </Typography>
        <Button startIcon={<EditIcon />} variant="outlined">
          Edit Job Alerts
        </Button>
      </Box>

      {jobAlerts.map((job) => (
        <JobCard key={job.id} {...job} />
      ))}

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination count={5} page={1} color="primary" />
      </Box>
    </Box>
  );
}