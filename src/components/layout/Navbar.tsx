"use client";

import Link from "next/link";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        {/* App Name / Logo */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <Link href="/core" style={{ textDecoration: "none", color: "inherit" }}>
            Coding Test App
          </Link>
        </Typography>

        {/* Navigation Links */}
        <Box>
          <Button color="inherit" component={Link} href="/core">
            Home
          </Button>
          <Button color="inherit" component={Link} href="/problems">
            Problems
          </Button>
          <Button color="inherit" component={Link} href="/test">
            Test
          </Button>
          <Button color="inherit" component={Link} href="/auth/login">
            Login
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
