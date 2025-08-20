import { Box, Tabs, Tab, Typography } from "@mui/material";
import { useState } from "react";

export default function QuestionPanel() {
  const [tab, setTab] = useState(0);

  // TODO: Unlock code tab after timer
  return (
    <Box>
      <Tabs value={tab} onChange={(_, v) => setTab(v)}>
        <Tab label="Question" />
        <Tab label="Hint" />
        <Tab label="Code" disabled />
      </Tabs>
      <Box mt={2}>
        {tab === 0 && <Typography>Question text goes here.</Typography>}
        {tab === 1 && <Typography>Hint will be shown here.</Typography>}
        {tab === 2 && <Typography>Code solution will be shown here.</Typography>}
      </Box>
    </Box>
  );
}
