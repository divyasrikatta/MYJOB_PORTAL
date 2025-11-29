import { Box, Typography } from "@mui/material";

export default function JobAlerts1() {
  return (
    <Box sx={{ py: 3, px: 0 }}>
      <Typography variant="h4" mb={2}>
        Job Alerts
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This page is intentionally left minimal. Use it to add your preferred
        job alerts content later.
      </Typography>
    </Box>
  );
}