import { Backdrop, Box, CircularProgress, Typography } from "@mui/material";

export default function LoadingOverlay({
  open = true,
  message = "Loading...",
}: {
  open?: boolean;
  message?: string;
}) {
  return (
    <Backdrop
      open={open}
      sx={{
        zIndex: (t) => t.zIndex.drawer + 1,
        color: "#fff",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
      }}
    >
      <Box
        role="status"
        sx={{
          display: "grid",
          justifyItems: "center",
          gap: 1.5,
          p: 3,
          minWidth: 240,
          bgcolor: "#000",
          color: "#fff",
          borderRadius: 2,
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 8px 30px rgba(0,0,0,.6)",
        }}
      >
        <CircularProgress color="inherit" />
        <Typography variant="body2">{message}</Typography>
      </Box>
    </Backdrop>
  );
}
