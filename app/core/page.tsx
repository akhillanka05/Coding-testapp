"use client";

import { Typography, Box } from "@mui/material";

export default function CorePage() {
  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Welcome 🎉
      </Typography>
      <Typography>
        This is your main app landing page after login.
      </Typography>
    </Box>
  );
}
