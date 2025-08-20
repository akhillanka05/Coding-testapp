import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";

export default function CodeEditor() {
  const [code, setCode] = useState("// Write your code here");

  const handleSubmit = () => {
    // TODO: Submit code and show result
  };

  return (
    <Box>
      <TextField
        multiline
        minRows={15}
        fullWidth
        value={code}
        onChange={e => setCode(e.target.value)}
        variant="outlined"
      />
      <Button variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>
        Submit Answer
      </Button>
    </Box>
  );
}
