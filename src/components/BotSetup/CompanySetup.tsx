import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Paper, Button, Typography, Input } from "../../../dists";

const CompanySetup = () => {
  const navigate = useNavigate();
  const { workspaceId } = useParams(); // 👈 get workspace id from URL

  const [formData, setFormData] = useState({
    company_name: "",
    website_url: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const token = localStorage.getItem("access");

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/accounts/company-profile/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            workspace_id: workspaceId, // 👈 send workspace id
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Company profile created! Collecting info...");

        setTimeout(() => {
          navigate(`/workspace/${workspaceId}/select-bot-type`);
        }, 1000);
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
            text="Company Setup"
            variant="h5"
            fontWeight={700}
            textAlign="center"
            sx={{ mb: 2 }}
          />

          <Input
            name="company_name"
            label="Company Name"
            type="text"
            placeholder="e.g. Acme Corp"
            value={formData.company_name}
            onChange={handleChange}
            required
            fullWidth
          />

          <Input
            name="website_url"
            label="Website URL"
            type="url"
            placeholder="https://example.com"
            value={formData.website_url}
            onChange={handleChange}
            required
            fullWidth
          />

          <Button
            type="submit"
            label={loading ? "Collecting info..." : "Save & Collect Info"}
            disabled={loading}
            variant="contained"
            color="success"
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
        </Box>
      </Paper>
    </Box>
  );
};

export default CompanySetup;
