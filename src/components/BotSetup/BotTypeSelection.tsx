import { useNavigate, useParams } from "react-router-dom";
import { Box, Paper, Typography } from "../../../dists";

const BOT_TYPES = [
  { value: "support", label: "Customer Support Bot" },
  { value: "sales", label: "Sales / Lead Bot" },
  { value: "assistant", label: "Virtual Assistant" },
  { value: "scraper", label: "Data Collection Bot" },
  { value: "analytics", label: "Monitoring / Analytics Bot" },
  { value: "other", label: "Other" },
];

const BotTypeSelection = () => {
  const { workspaceId } = useParams();
  const navigate = useNavigate();

  const handleBotSelect = async (botType: string) => {
    const token = localStorage.getItem("access");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/bot/create/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: `${botType} Bot`,
            description: `Auto-generated ${botType} bot`,
            workspace_id: workspaceId,
            bot_type: botType,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        // ✅ Bot created successfully
        navigate(`/workspace/${workspaceId}/knowledge-base/${data.bot.id}`);
      } else {
        alert("❌ Failed to create bot: " + JSON.stringify(data));
      }
    } catch (error) {
      console.error(error);
      alert("⚠️ Error creating bot.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "grey.50",
        p: 3,
      }}
    >
      <Typography
        text="Select Your Bot Type"
        variant="h4"
        fontWeight={700}
        textAlign="center"
        sx={{ mb: 4 }}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
          width: "100%",
          maxWidth: 900,
        }}
      >
        {BOT_TYPES.map((bot) => (
          <Paper
            key={bot.value}
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "flex-start",
              cursor: "pointer",
              border: "1px solid",
              borderColor: "divider",
              transition: "all 0.2s ease-in-out",
              "&:hover": {
                boxShadow: 3,
                borderColor: "primary.main",
                transform: "translateY(-4px)",
              },
            }}
            // Need to add an onClick handler on the Paper itself or wrap it in a Button
            // Wrapping the whole Paper's content in a button is visually cleaner with standard Mui setup:
          >
            <Box
              onClick={() => handleBotSelect(bot.value)}
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography text={bot.label} variant="h6" fontWeight={600} />
              <Typography
                text={`Click to create a ${bot.label}.`}
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1 }}
              />
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default BotTypeSelection;
