// src/components/BotSetup/UserChat.tsx
import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Box, Paper, Button, Typography, Input } from "../../../dists";

interface Message {
  role: "user" | "bot" | "admin" | "system";
  content: string;
  timestamp: Date;
}

type HandoverStatus =
  | "bot_active"
  | "handover_pending"
  | "handover_active"
  | "handover_resolved";

const UserChat = () => {
  const { botId } = useParams<{ botId: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [handoverStatus, setHandoverStatus] =
    useState<HandoverStatus>("bot_active");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Create chat session on mount
  useEffect(() => {
    const createSession = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/chat/session/create/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              bot_uuid: botId,
              user_uuid:
                localStorage.getItem("user_uuid") || crypto.randomUUID(),
              metadata: { channel: "web" },
            }),
          },
        );

        const data = await response.json();

        if (response.ok && data.data?.session_token) {
          setSessionToken(data.data.session_token);
          localStorage.setItem("session_token", data.data.session_token);

          // Store user_uuid if not exists
          if (!localStorage.getItem("user_uuid") && data.data.user_uuid) {
            localStorage.setItem("user_uuid", data.data.user_uuid);
          }
        }
      } catch (error) {
        console.error("Failed to create session:", error);
        setMessages((prev) => [
          ...prev,
          {
            role: "system",
            content:
              "⚠️ Failed to initialize chat session. Please refresh the page.",
            timestamp: new Date(),
          },
        ]);
      }
    };

    // Try to use existing session token
    const existingToken = localStorage.getItem("session_token");
    if (existingToken) {
      setSessionToken(existingToken);
    } else {
      createSession();
    }
  }, [botId]);

  const handleSend = async () => {
    if (!input.trim() || !sessionToken) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/chat/chatbot/stream/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionToken}`,
          },
          body: JSON.stringify({
            question: input,
            bot_uuid: botId,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let botResponse = "";
      let isHandoverEvent = false;

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("event: handover")) {
              isHandoverEvent = true;
              setHandoverStatus("handover_pending");
              setMessages((prev) => [
                ...prev,
                {
                  role: "system",
                  content: "🤝 Connecting you with a human agent...",
                  timestamp: new Date(),
                },
              ]);
            } else if (line.startsWith("event: handover_triggered")) {
              setHandoverStatus("handover_pending");
              setMessages((prev) => [
                ...prev,
                {
                  role: "system",
                  content:
                    "🤝 Your conversation is being transferred to a human agent for better assistance.",
                  timestamp: new Date(),
                },
              ]);
            } else if (line.startsWith("data: ")) {
              const data = line.substring(6);
              if (data === "[DONE]") {
                break;
              }
              botResponse += data;
            }
          }
        }

        if (botResponse && !isHandoverEvent) {
          setMessages((prev) => [
            ...prev,
            {
              role: handoverStatus === "handover_active" ? "admin" : "bot",
              content: botResponse,
              timestamp: new Date(),
            },
          ]);

          // Transition to active handover based on SSE event, not message content
          if (handoverStatus === "handover_pending" && isHandoverEvent) {
            setHandoverStatus("handover_active");
          }
        } else if (isHandoverEvent && botResponse) {
          // Handover message from bot
          setMessages((prev) => [
            ...prev,
            {
              role: "system",
              content: botResponse,
              timestamp: new Date(),
            },
          ]);
          setHandoverStatus("handover_active");
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "system",
          content: "⚠️ Error sending message. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = () => {
    switch (handoverStatus) {
      case "bot_active":
        return (
          <Box
            sx={{
              bgcolor: "success.light",
              color: "success.dark",
              px: 1.5,
              py: 0.5,
              borderRadius: 4,
            }}
          >
            <Typography
              text="🤖 Bot Active"
              variant="caption"
              fontWeight={600}
            />
          </Box>
        );
      case "handover_pending":
        return (
          <Box
            sx={{
              bgcolor: "warning.light",
              color: "warning.dark",
              px: 1.5,
              py: 0.5,
              borderRadius: 4,
            }}
          >
            <Typography
              text="⏳ Connecting to Agent..."
              variant="caption"
              fontWeight={600}
            />
          </Box>
        );
      case "handover_active":
        return (
          <Box
            sx={{
              bgcolor: "secondary.light",
              color: "secondary.dark",
              px: 1.5,
              py: 0.5,
              borderRadius: 4,
            }}
          >
            <Typography
              text="👤 Human Agent Active"
              variant="caption"
              fontWeight={600}
            />
          </Box>
        );
      case "handover_resolved":
        return (
          <Box
            sx={{
              bgcolor: "info.light",
              color: "info.dark",
              px: 1.5,
              py: 0.5,
              borderRadius: 4,
            }}
          >
            <Typography text="✅ Resolved" variant="caption" fontWeight={600} />
          </Box>
        );
    }
  };

  if (!sessionToken) {
    return (
      <Paper
        elevation={4}
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
          width: 384,
          height: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 3,
          p: 3,
          zIndex: 50,
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              border: "3px solid transparent",
              borderTopColor: "primary.main",
              borderBottomColor: "primary.main",
              animation: "spin 1s linear infinite",
            }}
          />
          <Typography
            text="Initializing chat..."
            variant="body2"
            color="text.secondary"
          />
        </Box>
      </Paper>
    );
  }

  return (
    <Paper
      elevation={4}
      sx={{
        position: "fixed",
        bottom: 16,
        right: 16,
        width: 384,
        maxHeight: 600,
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
          background: (theme) =>
            `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          color: "white",
          p: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Typography
            text="Customer Support"
            variant="subtitle1"
            fontWeight={600}
          />
          {getStatusBadge()}
        </Box>
        <Typography
          text={
            handoverStatus === "handover_active"
              ? "You're chatting with a human agent"
              : "Powered by AI"
          }
          variant="caption"
          sx={{ opacity: 0.9 }}
        />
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
          <Box
            sx={{
              textAlign: "center",
              py: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                bgcolor: "info.light",
                borderRadius: "50%",
                width: 64,
                height: 64,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
              }}
            >
              <span style={{ fontSize: "2rem" }}>👋</span>
            </Box>
            <Typography
              text="Hi! How can I help you today?"
              variant="body1"
              fontWeight={500}
              color="text.primary"
            />
            <Typography
              text="Ask me anything about our products or services"
              variant="caption"
              color="text.secondary"
              sx={{ mt: 1 }}
            />
          </Box>
        )}

        {messages.map((msg, idx) => {
          const isSystem = msg.role === "system";
          const isUser = msg.role === "user";
          const isAdmin = msg.role === "admin";
          const isBot = msg.role === "bot";

          return (
            <Box
              key={idx}
              sx={{
                display: "flex",
                justifyContent: isSystem
                  ? "center"
                  : isUser
                    ? "flex-end"
                    : "flex-start",
                width: "100%",
              }}
            >
              <Paper
                elevation={isUser || isAdmin ? 1 : 0}
                sx={{
                  p: 1.5,
                  borderRadius: 3,
                  maxWidth: "80%",
                  display: "flex",
                  flexDirection: "column",
                  bgcolor: isSystem
                    ? "warning.light"
                    : isUser
                      ? "primary.main"
                      : isAdmin
                        ? "secondary.main"
                        : "grey.200",
                  color: isSystem
                    ? "warning.dark"
                    : isUser || isAdmin
                      ? "primary.contrastText"
                      : "text.primary",
                }}
              >
                {isAdmin && (
                  <Typography
                    text="👤 Human Agent"
                    variant="caption"
                    fontWeight={600}
                    sx={{ mb: 0.5, color: "secondary.light" }}
                  />
                )}
                {isBot && (
                  <Typography
                    text="🤖 Bot"
                    variant="caption"
                    fontWeight={600}
                    sx={{ mb: 0.5, color: "text.secondary" }}
                  />
                )}

                <Typography
                  text={msg.content}
                  variant="body2"
                  sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
                />

                <Typography
                  text={msg.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  variant="caption"
                  sx={{
                    mt: 0.5,
                    alignSelf: isSystem ? "center" : "flex-end",
                    color:
                      isUser || isAdmin
                        ? "rgba(255,255,255,0.7)"
                        : isSystem
                          ? "warning.dark"
                          : "text.disabled",
                  }}
                />
              </Paper>
            </Box>
          );
        })}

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
                borderRadius: 3,
                maxWidth: "80%",
                bgcolor: "grey.200",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ display: "flex", gap: 0.5 }}>
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: "grey.500",
                      borderRadius: "50%",
                      animation: "pulse 1.5s infinite",
                    }}
                  />
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: "grey.500",
                      borderRadius: "50%",
                      animation: "pulse 1.5s infinite 200ms",
                    }}
                  />
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: "grey.500",
                      borderRadius: "50%",
                      animation: "pulse 1.5s infinite 400ms",
                    }}
                  />
                </Box>
                <Typography
                  text={
                    handoverStatus === "handover_active"
                      ? "Agent is typing..."
                      : "Thinking..."
                  }
                  variant="caption"
                  color="text.primary"
                />
              </Box>
            </Paper>
          </Box>
        )}

        <div ref={messagesEndRef} />
      </Box>

      {/* Input area */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          p: 1.5,
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        {handoverStatus === "handover_active" && (
          <Box
            sx={{
              bgcolor: "secondary.light",
              border: "1px solid",
              borderColor: "secondary.main",
              borderRadius: 2,
              p: 1,
              mb: 1.5,
            }}
          >
            <Typography
              text="💬 You're chatting with a human agent who will assist you"
              variant="caption"
              color="secondary.dark"
            />
          </Box>
        )}

        <Box sx={{ display: "flex", gap: 1 }}>
          <Box sx={{ flex: 1 }}>
            <Input
              name="user-chat-input"
              label=""
              fullWidth
              placeholder={
                handoverStatus === "handover_active"
                  ? "Message the agent..."
                  : "Type your message..."
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={
                ((e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }) as any
              }
              disabled={loading}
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
            disabled={loading || !input.trim()}
            variant="contained"
            color="primary"
            sx={{
              borderRadius: 2,
              px: 3,
              minWidth: "auto",
              background: (theme) =>
                `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              "&:hover": {
                background: (theme) =>
                  `linear-gradient(to right, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`,
              },
            }}
          />
        </Box>

        <Typography
          text="Press Enter to send • Shift + Enter for new line"
          variant="caption"
          color="text.disabled"
          textAlign="center"
          sx={{ mt: 1 }}
        />
      </Box>
    </Paper>
  );
};

export default UserChat;
