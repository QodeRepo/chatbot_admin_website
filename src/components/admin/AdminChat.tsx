// src/components/admin/AdminChat.tsx
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Button,
  Typography,
  Input as MyInput,
} from "../../../dists";

interface Message {
  id: string;
  sender: "user" | "admin" | "bot";
  content: string;
  timestamp: string;
  audio_base64?: string;
}

interface HandoverInfo {
  id: string;
  user_email: string;
  bot_id: string;
  status: string;
  created_at: string;
  assigned_to?: string;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL + "/api/chat";

const AdminChat = () => {
  const { handoverId } = useParams<{ handoverId: string }>();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [handoverInfo, setHandoverInfo] = useState<HandoverInfo | null>(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected" | "error"
  >("connecting");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  // ── Voice state ────────────────────────────────────────────────
  const [isRecording, setIsRecording] = useState(false);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (handoverId) {
      const token = sessionStorage.getItem("admin_access");
      if (!token) {
        navigate("/admin/login");
        return;
      }

      setConnectionStatus("connecting");

      // Connect to WebSocket
      const wsUrl = `${import.meta.env.VITE_WS_BASE_URL}/ws/admin/handover/${handoverId}/?token=${token}`;
      console.log("🔌 Connecting to WebSocket:", wsUrl);

      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log("✅ WebSocket connected");
        setWsConnected(true);
        setConnectionStatus("connected");
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          console.log("📨 WebSocket message:", data);

          // Handle connection_established / conversation_history on connect
          if (
            data.type === "connection_established" ||
            data.type === "conversation_history" ||
            data.conversation_history
          ) {
            const history =
              data.conversation_history || data.messages || data.data || [];
            const formattedMessages = history.map((msg: any) => ({
              id:
                msg.id ||
                msg.message_id ||
                `${msg.sender || msg.sender_type}-${msg.timestamp || msg.created_at}`,
              sender:
                msg.sender ||
                msg.sender_type ||
                (msg.is_admin ? "admin" : "user"),
              content: msg.content || msg.message || msg.text || "",
              timestamp:
                msg.timestamp ||
                msg.created_at ||
                msg.sent_at ||
                new Date().toISOString(),
              audio_base64: msg.audio_base64 || undefined,
            }));
            setMessages(formattedMessages);

            // Set handover info from connection_established payload
            if (data.type === "connection_established") {
              setHandoverInfo({
                id: data.handover_uuid || handoverId || "",
                user_email: data.user_uuid || "",
                bot_id: "",
                status: data.is_bot_active ? "active" : "assigned",
                created_at: new Date().toISOString(),
              });
            } else if (data.handover) {
              setHandoverInfo(data.handover);
            }
          }

          // Handle new user message
          else if (data.type === "user_message") {
            const newMessage: Message = {
              id: data.id || data.message_id || String(Date.now()),
              sender: "user",
              content: data.content || data.message || "",
              timestamp:
                data.timestamp || data.created_at || new Date().toISOString(),
              audio_base64: data.audio_base64 || undefined,
            };
            setMessages((prev) => {
              if (prev.some((msg) => msg.id === newMessage.id)) return prev;
              return [...prev, newMessage];
            });
          }

          // Handle admin message echo (confirmation)
          else if (
            data.type === "admin_message" ||
            data.type === "message_sent"
          ) {
            const newMessage: Message = {
              id: data.id || data.message_id || String(Date.now()),
              sender: "admin",
              content: data.content || data.message || "",
              timestamp:
                data.timestamp || data.created_at || new Date().toISOString(),
              audio_base64: data.audio_base64 || undefined,
            };
            setMessages((prev) => {
              if (prev.some((msg) => msg.id === newMessage.id)) return prev;
              return [...prev, newMessage];
            });
            setLoading(false);
          }

          // Handle handover resolved
          else if (data.type === "handover_resolved") {
            alert("✅ Handover resolved successfully");
            navigate("/admin/dashboard");
          }

          // Handle handover status update (sent by backend on resolve)
          else if (data.type === "handover_status_update") {
            if (data.is_bot_active === true) {
              alert("✅ Handover resolved. Bot reactivated.");
              navigate("/admin/dashboard");
            }
          }

          // Handle handover updated (legacy)
          else if (data.type === "handover_updated" && data.handover) {
            setHandoverInfo(data.handover);
          }

          // Handle errors
          else if (data.type === "error") {
            console.error("❌ WebSocket error:", data.message);
            alert(data.message || "An error occurred");
            setLoading(false);
          }
        } catch (error) {
          console.error(
            "❌ Error parsing WebSocket message:",
            error,
            event.data,
          );
        }
      };

      ws.onerror = (error) => {
        console.error("❌ WebSocket error:", error);
        setWsConnected(false);
        setConnectionStatus("error");
      };

      ws.onclose = (event) => {
        console.log("🔌 WebSocket disconnected:", event.code, event.reason);
        setWsConnected(false);
        setConnectionStatus("disconnected");
      };

      wsRef.current = ws;

      // Cleanup on unmount
      return () => {
        if (wsRef.current) {
          console.log("Closing WebSocket");
          wsRef.current.close();
        }
      };
    }
  }, [handoverId, navigate]);

  // Send message via WebSocket
  const handleSend = () => {
    if (
      !input.trim() ||
      !handoverId ||
      !wsRef.current ||
      wsRef.current.readyState !== WebSocket.OPEN
    ) {
      if (!wsConnected) {
        alert("WebSocket not connected. Please refresh the page.");
      }
      return;
    }

    setLoading(true);

    // Send message via WebSocket
    wsRef.current.send(
      JSON.stringify({
        type: "send_message",
        content: input,
      }),
    );

    // Clear input immediately, message will appear when WebSocket confirms
    setInput("");
  };

  // Resolve handover via WebSocket
  const handleResolve = () => {
    if (!confirm("Are you sure you want to resolve this handover?")) return;

    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      alert("WebSocket not connected. Please refresh the page.");
      return;
    }

    wsRef.current.send(
      JSON.stringify({
        type: "resolve_handover",
      }),
    );
  };

  // ── Voice recording handlers ───────────────────────────────────
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : "audio/webm",
      });
      audioChunksRef.current = [];
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        // Stop mic indicator
        stream.getTracks().forEach((t) => t.stop());

        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        if (audioBlob.size === 0) return;

        setLoading(true);

        try {
          const token = sessionStorage.getItem("admin_access");
          if (!token) {
            alert("Session expired. Please login again.");
            setLoading(false);
            return;
          }

          // Transcribe audio via backend
          const form = new FormData();
          form.append("audio", audioBlob, "recording.webm");

          const res = await fetch(`${API_BASE}/admin/transcribe/`, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body: form,
          });

          const data = await res.json();
          if (!res.ok) {
            throw new Error(
              data?.message || data?.error || `Server error: ${res.status}`,
            );
          }

          const transcript = data?.data?.transcript || data?.transcript || "";
          const audio_base64 =
            data?.data?.audio_base64 || data?.audio_base64 || "";
          if (!transcript.trim()) {
            alert("Could not recognise speech in the recording.");
            setLoading(false);
            return;
          }

          // Send transcribed text via WebSocket (same as text send)
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(
              JSON.stringify({
                type: "send_message",
                content: `🎤 ${transcript}`,
                audio_base64: audio_base64,
              }),
            );
          } else {
            alert("WebSocket not connected. Please refresh.");
          }
        } catch (err: any) {
          console.error("Voice transcription failed:", err);
          alert(
            `Voice transcription failed: ${err.message || "Unknown error"}`,
          );
        } finally {
          setLoading(false);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert("Microphone access denied. Please allow microphone permissions.");
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  // Play any message as speech (TTS) or directly from base64
  const playMessageAudio = async (
    msgId: string,
    textOrBase64: string,
    isBase64: boolean = false,
  ) => {
    // Stop currently playing
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }

    if (playingAudioId === msgId) {
      setPlayingAudioId(null);
      return;
    }

    setPlayingAudioId(msgId);

    try {
      let finalAudioBase64 = "";

      if (isBase64) {
        finalAudioBase64 = textOrBase64;
      } else {
        const token = sessionStorage.getItem("admin_access");
        if (!token) return;

        const res = await fetch(`${API_BASE}/admin/tts/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ text: textOrBase64 }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "TTS failed");

        finalAudioBase64 = data?.data?.audio_base64 || data?.audio_base64;
        if (!finalAudioBase64) throw new Error("No audio returned");
      }

      const audio = new Audio(`data:audio/mp3;base64,${finalAudioBase64}`);
      currentAudioRef.current = audio;

      audio.onended = () => {
        setPlayingAudioId(null);
        currentAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingAudioId(null);
        currentAudioRef.current = null;
      };
      await audio.play();
    } catch (err: any) {
      console.error("Audio playback failed:", err);
      setPlayingAudioId(null);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/* Header */}
      <Paper
        elevation={1}
        sx={{
          borderRadius: 0,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            mx: "auto",
            px: { xs: 2, sm: 3, lg: 4 },
            py: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Button
                variant="text"
                onClick={() => navigate("/admin/dashboard")}
                sx={{
                  color: "primary.main",
                  mb: 1,
                  px: 0,
                  "&:hover": { bgcolor: "transparent", color: "primary.dark" },
                }}
                label="← Back to Dashboard"
              />

              <Typography
                text="Chat with User"
                variant="h5"
                fontWeight={700}
                color="text.primary"
              />

              {handoverInfo && (
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                  }}
                >
                  <Typography
                    text={handoverInfo.user_email}
                    variant="body2"
                    fontWeight={500}
                    color="text.secondary"
                  />
                  <Typography text="•" variant="body2" color="text.disabled" />
                  <Typography
                    text={`Bot ID: ${handoverInfo.bot_id}`}
                    variant="body2"
                    color="text.secondary"
                  />
                  <Typography text="•" variant="body2" color="text.disabled" />
                  <Box
                    sx={{
                      bgcolor: "grey.100",
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      text={`Handover: ${handoverId?.substring(0, 13)}...`}
                      variant="caption"
                      sx={{ fontFamily: "monospace", color: "text.secondary" }}
                    />
                  </Box>
                  <Typography text="•" variant="body2" color="text.disabled" />
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 4,
                      bgcolor:
                        handoverInfo.status === "pending"
                          ? "warning.light"
                          : handoverInfo.status === "assigned"
                            ? "info.light"
                            : "success.light",
                      color:
                        handoverInfo.status === "pending"
                          ? "warning.dark"
                          : handoverInfo.status === "assigned"
                            ? "info.dark"
                            : "success.dark",
                    }}
                  >
                    <Typography
                      text={handoverInfo.status}
                      variant="caption"
                      fontWeight={600}
                    />
                  </Box>
                  <Typography text="•" variant="body2" color="text.disabled" />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 4,
                      bgcolor:
                        connectionStatus === "connected"
                          ? "success.light"
                          : connectionStatus === "connecting"
                            ? "warning.light"
                            : "error.light",
                      color:
                        connectionStatus === "connected"
                          ? "success.dark"
                          : connectionStatus === "connecting"
                            ? "warning.dark"
                            : "error.dark",
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor:
                          connectionStatus === "connected"
                            ? "success.main"
                            : connectionStatus === "connecting"
                              ? "warning.main"
                              : "error.main",
                        animation:
                          connectionStatus === "connecting"
                            ? "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
                            : "none",
                      }}
                    />
                    <Typography
                      text={
                        connectionStatus === "connected"
                          ? "Live"
                          : connectionStatus === "connecting"
                            ? "Connecting..."
                            : "Disconnected"
                      }
                      variant="caption"
                      fontWeight={600}
                    />
                  </Box>
                </Box>
              )}
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              {handoverInfo?.status === "assigned" && (
                <Button
                  label="Resolve Handover"
                  onClick={handleResolve}
                  variant="contained"
                  color="success"
                  sx={{ borderRadius: 2 }}
                />
              )}
              <Button
                label="Close"
                onClick={() => navigate("/admin/dashboard")}
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  color: "text.secondary",
                  borderColor: "divider",
                  "&:hover": { bgcolor: "action.hover" },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Chat Messages */}
      <Box
        sx={{ flex: 1, overflowY: "auto", px: { xs: 2, sm: 3, lg: 4 }, py: 3 }}
      >
        <Box
          sx={{
            maxWidth: 896,
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {messages.length === 0 ? (
            <Box sx={{ textAlign: "center", mt: 8 }}>
              <Typography
                text="No messages yet"
                variant="h6"
                color="text.secondary"
              />
              <Typography
                text="Start the conversation with the user"
                variant="body2"
                color="text.disabled"
                sx={{ mt: 1 }}
              />
            </Box>
          ) : (
            messages.map((msg) => (
              <Box
                key={msg.id}
                sx={{
                  display: "flex",
                  justifyContent:
                    msg.sender === "admin" ? "flex-end" : "flex-start",
                  width: "100%",
                }}
              >
                <Paper
                  elevation={msg.sender === "admin" ? 2 : 1}
                  sx={{
                    maxWidth: "70%",
                    borderRadius: 4,
                    px: 2,
                    py: 1.5,
                    bgcolor:
                      msg.sender === "admin"
                        ? "primary.main"
                        : "background.paper",
                    color:
                      msg.sender === "admin"
                        ? "primary.contrastText"
                        : "text.primary",
                    border: msg.sender !== "admin" ? "1px solid" : "none",
                    borderColor: "divider",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 0.5,
                    }}
                  >
                    <Typography
                      text={msg.sender === "admin" ? "You (Admin)" : "User"}
                      variant="caption"
                      fontWeight={600}
                      sx={{
                        color:
                          msg.sender === "admin"
                            ? "rgba(255,255,255,0.9)"
                            : "text.secondary",
                      }}
                    />
                    <Typography
                      text={new Date(msg.timestamp).toLocaleTimeString()}
                      variant="caption"
                      sx={{
                        color:
                          msg.sender === "admin"
                            ? "rgba(255,255,255,0.6)"
                            : "text.disabled",
                      }}
                    />
                  </Box>
                  <Typography
                    text={msg.content}
                    variant="body2"
                    sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
                  />

                  {/* Listen button (TTS/Audio) */}
                  {msg.audio_base64 && (
                    <Button
                      variant="text"
                      onClick={() => {
                        if (msg.audio_base64) {
                          playMessageAudio(msg.id, msg.audio_base64, true);
                        } else {
                          playMessageAudio(
                            msg.id,
                            msg.content.replace(/^\ud83c\udfa4\s*/, ""),
                          );
                        }
                      }}
                      sx={{
                        mt: 1,
                        p: 0,
                        minWidth: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        color:
                          msg.sender === "admin"
                            ? "rgba(255,255,255,0.8)"
                            : "primary.main",
                        "&:hover": {
                          bgcolor: "transparent",
                          color:
                            msg.sender === "admin" ? "white" : "primary.dark",
                        },
                      }}
                      label={playingAudioId === msg.id ? "Pause" : "Listen"}
                    />
                  )}
                </Paper>
              </Box>
            ))
          )}
          <div ref={messagesEndRef} />
        </Box>
      </Box>

      {/* Input Area */}
      <Paper
        elevation={4}
        sx={{
          borderRadius: 0,
          borderTop: "1px solid",
          borderColor: "divider",
          zIndex: 10,
        }}
      >
        <Box
          sx={{ maxWidth: 896, mx: "auto", px: { xs: 2, sm: 3, lg: 4 }, py: 2 }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Box sx={{ flex: 1 }}>
              <MyInput
                name="chat-input"
                label=""
                fullWidth
                placeholder="Type your message to the user..."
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
                disabled={
                  loading || isRecording || handoverInfo?.status === "resolved"
                }
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />
            </Box>

            {/* Mic button */}
            <Button
              variant="contained"
              onClick={isRecording ? stopRecording : startRecording}
              disabled={
                (loading && !isRecording) || handoverInfo?.status === "resolved"
              }
              color={isRecording ? "error" : "inherit"}
              sx={{
                minWidth: 48,
                width: 48,
                height: 48,
                p: 0,
                borderRadius: "50%",
                bgcolor: isRecording ? "error.main" : "grey.200",
                color: isRecording ? "white" : "grey.700",
                "&:hover": {
                  bgcolor: isRecording ? "error.dark" : "grey.300",
                },
                animation: isRecording ? "pulse 2s infinite" : "none",
              }}
              label={isRecording ? "Stop" : "Mic"}
            />

            <Button
              label={loading ? "Sending..." : "Send"}
              onClick={handleSend}
              disabled={
                loading ||
                !input.trim() ||
                isRecording ||
                handoverInfo?.status === "resolved"
              }
              variant="contained"
              color="primary"
              sx={{
                height: 48,
                px: 4,
                borderRadius: 2,
                fontWeight: 600,
              }}
            />
          </Box>

          {isRecording && (
            <Typography
              text="🎤 Recording... Click the stop button when done."
              variant="caption"
              color="error.main"
              textAlign="center"
              sx={{ display: "block", mt: 1, animation: "pulse 2s infinite" }}
            />
          )}

          {handoverInfo?.status === "resolved" && (
            <Typography
              text="This handover has been resolved. You cannot send new messages."
              variant="caption"
              color="text.secondary"
              textAlign="center"
              sx={{ display: "block", mt: 1 }}
            />
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminChat;
