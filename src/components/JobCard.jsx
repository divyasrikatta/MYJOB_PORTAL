import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  IconButton,
  Button,
} from "@mui/material";
import {
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  LocationOn as LocationOnIcon,
  AttachMoney as AttachMoneyIcon,
  AccessTime as AccessTimeIcon,
  ErrorOutline as ErrorOutlineIcon,
} from "@mui/icons-material";
import { useState } from "react";
import PropTypes from 'prop-types';
import './JobCard.css';

export default function JobCard({
  title,
  company,
  logo,
  location,
  salary,
  type,
  timeRemaining,
  isExpired,
  initialBookmarked = false,
  variant = "default",
}) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);

  return (
    <Card className={`jobcard ${variant === 'highlighted' ? 'highlighted' : ''}`}>
      <CardContent>
        <Box className="jobcard-row">
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 1,
              bgcolor: logo,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Typography variant="h6" color="white">
              {company.charAt(0)}
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
              <Typography variant="h6" fontWeight={600}>
                {title}
              </Typography>
              <Chip
                label={type}
                size="small"
                sx={{
                  bgcolor: "info",
                  color: "white",
                  fontSize: "0.75rem",
                }}
              />
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <LocationOnIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                <Typography variant="body2" color="text.secondary">
                  {location}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <AttachMoneyIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                <Typography variant="body2" color="text.secondary">
                  {salary}
                </Typography>
              </Box>
              {timeRemaining && !isExpired && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <AccessTimeIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                  <Typography variant="body2" color="text.secondary">
                    {timeRemaining}
                  </Typography>
                </Box>
              )}
              {isExpired && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <ErrorOutlineIcon sx={{ fontSize: 18, color: "error.main" }} />
                  <Typography variant="body2" color="error.main">
                    Job Expire
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>

          <Box className="jobcard-actions">
            <IconButton onClick={() => setBookmarked(!bookmarked)}>
              {bookmarked ? (
                <BookmarkIcon sx={{ color: "primary.main" }} />
              ) : (
                <BookmarkBorderIcon />
              )}
            </IconButton>

            {isExpired ? (
              <Button
                variant="outlined"
                disabled
                sx={{ minWidth: 120 }}
              >
                Deadline Expired
              </Button>
            ) : (
              <Button
                variant="contained"
                endIcon={<span>→</span>}
                sx={{ minWidth: 120 }}
              >
                Apply Now
              </Button>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

JobCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  company: PropTypes.string.isRequired,
  logo: PropTypes.string,
  location: PropTypes.string,
  salary: PropTypes.string,
  type: PropTypes.string,
  timeRemaining: PropTypes.string,
  isExpired: PropTypes.bool,
  initialBookmarked: PropTypes.bool,
  variant: PropTypes.oneOf(["default", "highlighted"]),
};

JobCard.defaultProps = {
  logo: undefined,
  location: '',
  salary: '',
  type: 'Full-time',
  timeRemaining: undefined,
  isExpired: false,
  initialBookmarked: false,
  variant: 'default',
};
