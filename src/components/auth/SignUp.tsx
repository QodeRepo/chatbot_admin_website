// src/components/auth/Signup.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Paper, Button, Typography, Input } from "../../../dists";

const Signup = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/accounts/signup/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Signup successful!");

        // Save tokens
        localStorage.setItem("access", data.tokens.access);
        localStorage.setItem("refresh", data.tokens.refresh);

        // Save workspace id
        const workspaceId = data.workspace?.id;
        if (workspaceId) {
          localStorage.setItem("workspaceId", workspaceId);
          navigate(`/workspace/${workspaceId}/company-setup`);
        } else {
          navigate("/company-setup"); // fallback
        }
      } else {
        setMessage(`❌ ${JSON.stringify(data)}`);
      }
    } catch (error) {
      setMessage("⚠️ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "grey.50",
        px: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 400,
          p: 4,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Typography
            text="Sign Up"
            variant="h5"
            fontWeight={700}
            textAlign="center"
            sx={{ mb: 2 }}
          />

          <Input
            name="full_name"
            label="Full Name"
            type="text"
            placeholder="John Doe"
            value={formData.full_name}
            onChange={handleChange}
            required
            fullWidth
          />

          <Input
            name="email"
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
          />

          <Input
            name="password"
            label="Password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
          />

          <Button
            type="submit"
            label={loading ? "Signing up..." : "Sign Up"}
            disabled={loading}
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 1, py: 1.5, borderRadius: 2 }}
          />

          {message && (
            <Typography
              text={message}
              variant="body2"
              textAlign="center"
              color={message.startsWith("✅") ? "success.main" : "error.main"}
              sx={{ mt: 2 }}
            />
          )}

          {/* Optional existing login link if you want it (just matched to style) */}
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Typography
              text="Already have an account? "
              variant="body2"
              color="text.secondary"
              sx={{ display: "inline" }}
            />
            <Typography
              text="Login"
              variant="body2"
              color="primary.main"
              sx={{
                display: "inline",
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={() => navigate("/admin/login")}
            />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Signup;
