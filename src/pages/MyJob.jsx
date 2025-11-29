import { Box, Typography } from "@mui/material";

export default function MyJob() {
  return (
    <Box sx={{ py: 3, px: 0 }}>
      <Typography variant="h4" mb={2}>
        My Job
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This page is intentionally left minimal. Use it to add your preferred
        my job content later.
      </Typography>
    </Box>
  );
}