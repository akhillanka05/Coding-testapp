import { Box, Typography, Card, CardContent, Button, Stack } from "@mui/material";

export default function DashboardPage() {
  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Welcome to your Dashboard!
      </Typography>
      <Typography mb={4}>
        You are now logged in. Start your coding practice or view your test history here.
      </Typography>
      <Stack spacing={2} direction={{ xs: "column", sm: "row" }}>
        <Card sx={{ minWidth: 220 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Start New Test
            </Typography>
            <Button variant="contained" href="/setup" fullWidth>
              Start Test
            </Button>
          </CardContent>
        </Card>
        <Card sx={{ minWidth: 220 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              View History
            </Typography>
            <Button variant="outlined" href="#" fullWidth>
              History
            </Button>
          </CardContent>
        </Card>
        <Card sx={{ minWidth: 220 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Logout
            </Typography>
            <Button variant="text" color="error" fullWidth>
              Logout
            </Button>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
