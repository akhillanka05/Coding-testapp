"use client";

import { useState } from "react";
import { Box, Typography, TextField, MenuItem, Button } from "@mui/material";
import { useRouter } from "next/navigation";

export default function SetupPage() {
  const [language, setLanguage] = useState("javascript");
  const [difficulty, setDifficulty] = useState("easy");
  const router = useRouter();

  const handleStartTest = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Save parameters to context/state if needed
    router.push("/test");
  };

  return (
    <Box p={4} maxWidth={400} mx="auto">
      <Typography variant="h5" gutterBottom>
        Setup Your Test
      </Typography>
      <form onSubmit={handleStartTest}>
        <TextField
          select
          label="Select Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          fullWidth
          margin="normal"
        >
          <MenuItem value="javascript">JavaScript</MenuItem>
          <MenuItem value="python">Python</MenuItem>
          <MenuItem value="java">Java</MenuItem>
        </TextField>
        <TextField
          select
          label="Select Difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          fullWidth
          margin="normal"
        >
          <MenuItem value="easy">Easy</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="hard">Hard</MenuItem>
        </TextField>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
        >
          Start Test
        </Button>
      </form>
    </Box>
  );
}