import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  CircularProgress,
  Alert,
  Fade,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const LOGIN_REDIRECT_DELAY = 1200;

export default function LoginPage({ logIn }) {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError("");

    if (!emailOrPhone.trim()) {
      setError("Please enter your email or phone number");
      return;
    }
    if (!password.trim()) {
      setError("Please enter your password");
      return;
    }

    setIsLoading(true);
    setShowSuccess(true);
    setTimeout(() => logIn(), LOGIN_REDIRECT_DELAY);
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 2,
        overflow: "hidden",
      }}
    >
      {/* Professional Corporate Gradient Background */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, #1f3a70 0%, #2a5298 30%, #1e3c72 60%, #0a1e3f 100%)",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Subtle Geometric Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 15% 30%, rgba(255, 255, 255, 0.08) 0%, transparent 40%),radial-gradient(circle at 85% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 40%)",
          zIndex: 1,
        }}
      />

      {/* Main Container */}
      <Fade in={true} timeout={800}>
        <Box
          sx={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: 420,
          }}
        >
          {/* Logo Section */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 3,
              animation: "slideDown 0.6s ease-out",
              "@keyframes slideDown": {
                from: { opacity: 0, transform: "translateY(-30px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            <Box
              sx={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #1f3a70 0%, #2a5298 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 20px 60px rgba(31, 58, 112, 0.5)",
              }}
            >
              <FitnessCenterIcon sx={{ fontSize: 40, color: "white" }} />
            </Box>
          </Box>
          <Paper
            elevation={0}
            component="form"
            onSubmit={handleSubmit}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 3,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow:
                "0 25px 50px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1)",
              animation: "slideUp 0.6s ease-out 0.1s backwards",
              "@keyframes slideUp": {
                from: { opacity: 0, transform: "translateY(30px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
              position: "relative",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                mb: 1,
                color: "#1f3a70",
              }}
            >
              Welcome Back
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3, fontWeight: 500 }}
            >
              Login to continue your fitness journey
            </Typography>

            {error && (
              <Alert
                severity="error"
                sx={{ mb: 2.5, borderRadius: 2 }}
                onClose={() => setError("")}
              >
                {error}
              </Alert>
            )}

            <TextField
              label="Email or Phone"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              disabled={isLoading}
              fullWidth
              margin="normal"
              autoComplete="username"
              placeholder="Enter your email or phone"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": { backgroundColor: "rgba(31, 58, 112, 0.02)" },
                  "&.Mui-focused": {
                    boxShadow: "0 0 0 3px rgba(31, 58, 112, 0.1)",
                  },
                },
              }}
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              fullWidth
              margin="normal"
              autoComplete="current-password"
              placeholder="Enter your password"
              variant="outlined"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword((s) => !s)}
                      edge="end"
                      disabled={isLoading}
                      size="small"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": { backgroundColor: "rgba(31, 58, 112, 0.02)" },
                  "&.Mui-focused": {
                    boxShadow: "0 0 0 3px rgba(31, 58, 112, 0.1)",
                  },
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isLoading}
              sx={{
                mt: 3,
                py: 1.4,
                fontWeight: 700,
                fontSize: "1.1rem",
                letterSpacing: "0.5px",
                background: "linear-gradient(135deg, #1f3a70 0%, #2a5298 100%)",
                borderRadius: 2,
                textTransform: "uppercase",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                "&:hover:not(:disabled)": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 15px 40px rgba(31, 58, 112, 0.5)",
                },
                "&:active:not(:disabled)": { transform: "translateY(0px)" },
                "&:disabled": {
                  background:
                    "linear-gradient(135deg, #1f3a70 0%, #2a5298 100%)",
                  opacity: 0.8,
                },
              }}
            >
              {isLoading ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CircularProgress size={20} color="inherit" />
                  <span>Redirecting...</span>
                </Box>
              ) : (
                "Login with Keycloak"
              )}
            </Button>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: "block",
                mt: 2.5,
                textAlign: "center",
                lineHeight: 1.6,
              }}
            >
              Secure login powered by Keycloak. Your fitness data is protected.
            </Typography>
          </Paper>

          {showSuccess && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
                borderRadius: 3,
                zIndex: 100,
                animation: "fadeIn 0.3s ease-out",
                "@keyframes fadeIn": {
                  from: { opacity: 0 },
                  to: { opacity: 1 },
                },
              }}
            >
              <CheckCircleIcon
                sx={{
                  fontSize: 60,
                  color: "#4caf50",
                  mb: 2,
                  animation: "scaleIn 0.5s ease-out",
                  "@keyframes scaleIn": {
                    from: { transform: "scale(0.5)", opacity: 0 },
                    to: { transform: "scale(1)", opacity: 1 },
                  },
                }}
              />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Login Successful!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Redirecting to Keycloak...
              </Typography>
            </Box>
          )}

          <Box
            sx={{
              mt: 3,
              textAlign: "center",
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "0.875rem",
              animation: "fadeIn 0.8s ease-out 0.3s backwards",
              "@keyframes fadeIn": { from: { opacity: 0 }, to: { opacity: 1 } },
            }}
          >
            <Typography variant="caption" sx={{ display: "block" }}>
              © 2026 Fitness Tracker • All Rights Reserved
            </Typography>
          </Box>
        </Box>
      </Fade>
    </Box>
  );
}
