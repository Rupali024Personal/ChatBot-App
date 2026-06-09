import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import GradientButton from "../components/custom_button/GradientButton";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 2,
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: "5rem", md: "8rem" },
          fontWeight: 800,
          color: "#1ec6b6",
          lineHeight: 1,
        }}
      >
        404
      </Typography>

      <Typography
        variant="h4"
        sx={{
          mt: 2,
          fontWeight: 600,
          color: "white",
        }}
      >
        Page Not Found
      </Typography>

      <Typography
        sx={{
          mt: 2,
          color: "#9aa8b5",
          maxWidth: "500px",
          fontSize: "1rem",
        }}
      >
        The page you're looking for doesn't exist or may have been moved.
      </Typography>

      <GradientButton
        onClick={() => navigate("/")}
        sx={{
          mt: 4,
          minWidth: "220px",
        }}
      >
        Go To Homepage
      </GradientButton>
    </Box>
  );
};

export default NotFound;
