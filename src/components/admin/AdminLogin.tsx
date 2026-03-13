// src/components/admin/AdminLogin.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// ✅ All UI built with design system components — no raw HTML/Tailwind
import {
  Box,
  Paper,
  Button,
  Input,
  Typography,
  Snackbar,
} from "../../../dists";

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning" | "info";
  }>({ open: false, message: "", severity: "info" });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/accounts/token/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem("admin_access", data.access);
        sessionStorage.setItem("admin_refresh", data.refresh);
        sessionStorage.setItem("admin_email", formData.email);

        setSnackbar({
          open: true,
          message: "Login successful! Redirecting...",
          severity: "success",
        });

        setTimeout(() => navigate("/admin/dashboard"), 800);
      } else {
        setSnackbar({
          open: true,
          message: data.detail || "Invalid credentials. Please try again.",
          severity: "error",
        });
      }
    } catch {
      setSnackbar({
        open: true,
        message: "Something went wrong. Please try again.",
        severity: "warning",
      });
    } finally {
      setLoading(false);
    }
  };

  const emailError = formData.email.length > 0 && !formData.email.includes("@");
  const isSubmitDisabled = emailError || !formData.email || !formData.password;

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: (theme: any) =>
            `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.main} 100%)`,
          px: 2,
        }}
      >
        {/* Paper acts as the card container with elevation + rounded corners */}
        <Paper
          elevation={8}
          sx={{
            width: "100%",
            maxWidth: 440,
            borderRadius: 4,
            p: 4,
          }}
        >
          {/* Lock icon */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <Box
              sx={{
                borderRadius: "50%",
                p: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(124,58,237,0.1)",
              }}
            >
              <svg
                width="44"
                height="44"
                fill="none"
                stroke="#7c3aed"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </Box>
          </Box>

          {/* Title — Typography from design system */}
          <Typography
            text="Admin Login"
            variant="h5"
            fontWeight={700}
            textAlign="center"
            gutterBottom
          />

          {/* Subtitle — Typography from design system */}
          <Typography
            text="Access the handover management dashboard"
            variant="body2"
            color="text.secondary"
            textAlign="center"
            sx={{ mb: 3 }}
          />

          {/* Email — Input from design system with live validation */}
          <Input
            label="Admin Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            required
            autoComplete="email"
            error={emailError}
            helperText={emailError ? "Please enter a valid email address" : ""}
            sx={{ mb: 2 }}
          />

          {/* Password — Input from design system */}
          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            required
            autoComplete="current-password"
            sx={{ mb: 3 }}
          />

          {/* Submit — Button from design system with built-in loading spinner */}
          <Button
            label="Login to Admin Panel"
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            loading={loading}
            disabled={isSubmitDisabled}
          />

          {/* Back link */}
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography
              text="← Back to User Portal"
              variant="body2"
              color="primary"
              sx={{
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={() => navigate("/")}
            />
          </Box>
        </Paper>
      </Box>

      {/* Snackbar — replaces the old inline status message paragraph */}
      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        duration={4000}
        position={{ vertical: "bottom", horizontal: "center" }}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      />
    </>
  );
};

export default AdminLogin;
