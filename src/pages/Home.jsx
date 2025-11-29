import { Box, Typography } from "@mui/material";

export default function Home() {
  return (
    <Box sx={{ py: 3, px: 0 }}>
      <Typography variant="h4" mb={2}>
        Home
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This page is intentionally left minimal. Use it to add your preferred
        homepage content later.
      </Typography>
    </Box>
  );
}

