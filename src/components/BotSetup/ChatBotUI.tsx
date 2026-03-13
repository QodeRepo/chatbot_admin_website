// src/components/BotSetup/ChatBotUI.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Paper, Button, Typography, Input } from "../../../dists";

interface Message {
  role: "user" | "bot";
  content: string;
}

const ChatBotUI = () => {
  const { botId } = useParams<{ botId: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || !botId) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/bot/ask-demo/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ question: input, bot_id: botId }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          { role: "bot", content: data.answer || "No answer returned." },
        ]);
      } else {
        const errorMsg = data.detail || data.error || "Unknown error";
        setMessages((prev) => [
          ...prev,
          { role: "bot", content: `❌ Error: ${errorMsg}` },
        ]);
      }
    } catch (error) {
      console.error("Demo chat error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: "⚠️ Error contacting bot server." },
      ]);
    }

    setInput("");
    setLoading(false);
  };

  return (
    <Paper
      elevation={4}
      sx={{
        position: "fixed",
        bottom: 16,
        right: 16,
        width: 320,
        maxHeight: 500,
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        overflow: "hidden",
        zIndex: 50,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "primary.contrastText",
          p: 1.5,
          textAlign: "center",
        }}
      >
        <Typography text="Demo Bot 🤖" variant="subtitle1" fontWeight={600} />
      </Box>

      {/* Chat messages */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          bgcolor: "grey.50",
        }}
      >
        {messages.length === 0 && (
          <Paper
            elevation={0}
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: "grey.200",
              color: "text.primary",
              alignSelf: "flex-start",
            }}
          >
            <Typography
              text="Hi! I'm a demo bot. Ask me anything! 🤖"
              variant="body2"
            />
          </Paper>
        )}

        {messages.map((msg, idx) => (
          <Box
            key={idx}
            sx={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              width: "100%",
            }}
          >
            <Paper
              elevation={msg.role === "user" ? 1 : 0}
              sx={{
                p: 1.5,
                borderRadius: 2,
                maxWidth: "80%",
                wordBreak: "break-word",
                bgcolor: msg.role === "user" ? "primary.main" : "grey.200",
                color:
                  msg.role === "user" ? "primary.contrastText" : "text.primary",
              }}
            >
              <Typography text={msg.content} variant="body2" />
            </Paper>
          </Box>
        ))}

        {loading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              width: "100%",
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 2,
                maxWidth: "80%",
                bgcolor: "grey.200",
                color: "text.primary",
              }}
            >
              <Typography text="🤔 Thinking..." variant="body2" />
            </Paper>
          </Box>
        )}
      </Box>

      {/* Input box */}
      <Box
        sx={{
          display: "flex",
          p: 1.5,
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          gap: 1,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Input
            name="chat-demo-input"
            label=""
            fullWidth
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={
              ((e: React.KeyboardEvent<HTMLInputElement>) =>
                e.key === "Enter" && handleSend()) as any
            }
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />
        </Box>
        <Button
          label={loading ? "..." : "Send"}
          onClick={handleSend}
          disabled={loading}
          variant="contained"
          color="primary"
          sx={{ borderRadius: 2, minWidth: "auto", px: 2 }}
        />
      </Box>
    </Paper>
  );
};

export default ChatBotUI;
