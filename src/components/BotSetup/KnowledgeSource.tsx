import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Paper, Button, Typography, Input, Select } from "../../../dists";

const KnowledgeSource = () => {
  const { workspaceId, botId } = useParams();
  const navigate = useNavigate();

  const [resourceType, setResourceType] = useState("web");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("access");

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/bot/knowledge-add/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
            resource_type: resourceType,
            url,
            bot_id: botId,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        alert("✅ Knowledge source saved!");
        navigate(`/workspace/${workspaceId}/user-chat/${botId}`);
      } else {
        alert("❌ Failed: " + JSON.stringify(data));
      }
    } catch (error) {
      console.error(error);
      alert("⚠️ Error saving knowledge source.");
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
          maxWidth: 500,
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
          sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
        >
          <Typography
            text="Add Knowledge Source"
            variant="h5"
            fontWeight={700}
            textAlign="center"
            sx={{ mb: 1 }}
          />

          <Select
            label="Resource Type"
            value={resourceType}
            onChange={(val) => setResourceType(val)}
            options={[
              { value: "web", label: "Website" },
              { value: "pdf", label: "PDF" },
              { value: "docs", label: "Document" },
            ]}
            fullWidth
          />

          <Input
            name="title"
            label="Title"
            type="text"
            placeholder="e.g. Terms of Service"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            fullWidth
          />

          <Input
            name="description"
            label="Description"
            placeholder="Brief description of the source..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
          />

          <Input
            name="url"
            label="Resource URL"
            type="url"
            placeholder="https://example.com/terms"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            fullWidth
          />

          <Button
            type="submit"
            label="Save Knowledge"
            variant="contained"
            color="success"
            fullWidth
            sx={{ mt: 1, py: 1.5, borderRadius: 2 }}
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default KnowledgeSource;
