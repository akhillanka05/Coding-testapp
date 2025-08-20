import React from "react";
import { Container, Typography, Button, Stack } from "@mui/material";
import Link from "next/link";

export default function HomePage() {
  return (
    <Container maxWidth="md">
      <Typography variant="h3" gutterBottom sx={{ mt: 4 }}>
        Welcome to Coding Test App
      </Typography>

      <Typography variant="body1" paragraph>
        Timed tests, hints, and an integrated code editor — coming soon.
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button variant="contained" component={Link} href="/problems">
          View Problems
        </Button>
        <Button variant="outlined" component={Link} href="/auth/login">
          Login
        </Button>
      </Stack>
    </Container>
  );
}
