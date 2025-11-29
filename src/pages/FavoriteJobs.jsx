import { Box, Typography, Pagination } from "@mui/material";
import JobCard from "../components/JobCard";
import './FavoriteJobs.css';

const favoriteJobs = [
  {
    id: "1",
    title: "Technical Support Specialist",
    company: "Google",
    logo: "#EA4335",
    location: "Idaho, USA",
    salary: "$15K-$20K",
    type: "Full Time",
    isExpired: true,
    initialBookmarked: true,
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
    initialBookmarked: true,
  },
  {
    id: "3",
    title: "Senior UX Designer",
    company: "Slack",
    logo: "#4A154B",
    location: "United Kingdom of Great Britain",
    salary: "$30K-$35K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
    initialBookmarked: true,
  },
  {
    id: "4",
    title: "Junior Graphic Designer",
    company: "Facebook",
    logo: "#1877F2",
    location: "Mymensingh, Bangladesh",
    salary: "$40K-$50K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
    initialBookmarked: true,
  },
  {
    id: "5",
    title: "Technical Support Specialist",
    company: "Google",
    logo: "#EA4335",
    location: "Idaho, USA",
    salary: "$15K-$20K",
    type: "Full Time",
    isExpired: true,
    initialBookmarked: true,
  },
  {
    id: "6",
    title: "Product Designer",
    company: "Twitter",
    logo: "#1DA1F2",
    location: "Sivas, Turkey",
    salary: "$50K-$70K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
    initialBookmarked: true,
  },
  {
    id: "7",
    title: "Project Manager",
    company: "Adobe",
    logo: "#FF0000",
    location: "Ohio, USA",
    salary: "$50K-$60K",
    type: "Full Time",
    timeRemaining: "4 Days Remaining",
    initialBookmarked: true,
  },
  {
    id: "8",
    title: "Technical Support Specialist",
    company: "Google",
    logo: "#EA4335",
    location: "Idaho, USA",
    salary: "$15K-$20K",
    type: "Full Time",
    isExpired: true,
    initialBookmarked: true,
  },
];

export default function FavoriteJobs() {
  return (
    <Box>
      <Typography variant="h4" className="page-title">
        Favorite Jobs (17)
      </Typography>
      <Box className="jobs-list">
        {favoriteJobs.map((job) => (
          <JobCard key={job.id} {...job} />
        ))}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination count={5} page={1} color="primary" />
      </Box>
    </Box>
  );
}
