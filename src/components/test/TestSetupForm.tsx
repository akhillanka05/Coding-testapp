import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TestSetupForm() {
  const [complexity, setComplexity] = useState("easy");
  const [numQuestions, setNumQuestions] = useState(5);
  const [timeLimit, setTimeLimit] = useState(30);
  const router = useRouter();

  const handleStartTest = () => {
    // TODO: Save parameters to context/state
    router.push("/test");
  };

  return (
    <Box maxWidth={400} mx="auto" mt={8}>
      <Typography variant="h4" mb={2}>Setup Your Test</Typography>
      <TextField
        select
        label="Complexity"
        value={complexity}
        onChange={e => setComplexity(e.target.value)}
        fullWidth
        margin="normal"
      >
        <MenuItem value="easy">Easy</MenuItem>
        <MenuItem value="medium">Medium</MenuItem>
        <MenuItem value="hard">Hard</MenuItem>
      </TextField>
      <TextField
        label="Number of Questions"
        type="number"
        value={numQuestions}
        onChange={e => setNumQuestions(Number(e.target.value))}
        fullWidth
        margin="normal"
        inputProps={{ min: 1, max: 20 }}
      />
      <TextField
        label="Time Limit (minutes)"
        type="number"
        value={timeLimit}
        onChange={e => setTimeLimit(Number(e.target.value))}
        fullWidth
        margin="normal"
        inputProps={{ min: 5, max: 120 }}
      />
      <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleStartTest}>
        Start Test
      </Button>
    </Box>
  );
}
