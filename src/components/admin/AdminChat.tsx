// src/components/admin/AdminChat.tsx
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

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
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "connected" | "disconnected" | "error">("connecting");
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
          if (data.type === "connection_established" || data.type === "conversation_history" || data.conversation_history) {
            const history = data.conversation_history || data.messages || data.data || [];
            const formattedMessages = history.map((msg: any) => ({
              id: msg.id || msg.message_id || `${msg.sender || msg.sender_type}-${msg.timestamp || msg.created_at}`,
              sender: msg.sender || msg.sender_type || (msg.is_admin ? "admin" : "user"),
              content: msg.content || msg.message || msg.text || "",
              timestamp: msg.timestamp || msg.created_at || msg.sent_at || new Date().toISOString(),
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
              timestamp: data.timestamp || data.created_at || new Date().toISOString(),
              audio_base64: data.audio_base64 || undefined,
            };
            setMessages((prev) => {
              if (prev.some((msg) => msg.id === newMessage.id)) return prev;
              return [...prev, newMessage];
            });
          }

          // Handle admin message echo (confirmation)
          else if (data.type === "admin_message" || data.type === "message_sent") {
            const newMessage: Message = {
              id: data.id || data.message_id || String(Date.now()),
              sender: "admin",
              content: data.content || data.message || "",
              timestamp: data.timestamp || data.created_at || new Date().toISOString(),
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
          console.error("❌ Error parsing WebSocket message:", error, event.data);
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
    if (!input.trim() || !handoverId || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      if (!wsConnected) {
        alert("WebSocket not connected. Please refresh the page.");
      }
      return;
    }

    setLoading(true);

    // Send message via WebSocket
    wsRef.current.send(JSON.stringify({
      type: "send_message",
      content: input,
    }));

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

    wsRef.current.send(JSON.stringify({
      type: "resolve_handover",
    }));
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

        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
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
            throw new Error(data?.message || data?.error || `Server error: ${res.status}`);
          }

          const transcript = data?.data?.transcript || data?.transcript || "";
          const audio_base64 = data?.data?.audio_base64 || data?.audio_base64 || "";
          if (!transcript.trim()) {
            alert("Could not recognise speech in the recording.");
            setLoading(false);
            return;
          }

          // Send transcribed text via WebSocket (same as text send)
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify({
              type: "send_message",
              content: `🎤 ${transcript}`,
              audio_base64: audio_base64,
            }));
          } else {
            alert("WebSocket not connected. Please refresh.");
          }
        } catch (err: any) {
          console.error("Voice transcription failed:", err);
          alert(`Voice transcription failed: ${err.message || "Unknown error"}`);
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
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  // Play any message as speech (TTS) or directly from base64
  const playMessageAudio = async (msgId: string, textOrBase64: string, isBase64: boolean = false) => {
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
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="text-purple-600 hover:text-purple-800 mb-2 flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Dashboard
              </button>
              <h1 className="text-2xl font-bold text-gray-900">
                Chat with User
              </h1>
              {handoverInfo && (
                <div className="text-sm text-gray-500 mt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{handoverInfo.user_email}</span>
                    <span className="mx-2">•</span>
                    <span>Bot ID: {handoverInfo.bot_id}</span>
                    <span className="mx-2">•</span>
                    <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                      Handover: {handoverId?.substring(0, 13)}...
                    </span>
                    <span className="mx-2">•</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${handoverInfo.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : handoverInfo.status === "assigned"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                        }`}
                    >
                      {handoverInfo.status}
                    </span>
                    <span className="mx-2">•</span>
                    <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${connectionStatus === "connected"
                      ? "bg-green-100 text-green-800"
                      : connectionStatus === "connecting"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                      }`}>
                      <span className={`w-2 h-2 rounded-full ${connectionStatus === "connected"
                        ? "bg-green-500"
                        : connectionStatus === "connecting"
                          ? "bg-yellow-500 animate-pulse"
                          : "bg-red-500"
                        }`}></span>
                      {connectionStatus === "connected"
                        ? "🔴 Live"
                        : connectionStatus === "connecting"
                          ? "Connecting..."
                          : "Disconnected"}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              {handoverInfo?.status === "assigned" && (
                <button
                  onClick={handleResolve}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Resolve Handover
                </button>
              )}
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-4xl mx-auto w-full">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              <p className="text-lg">No messages yet</p>
              <p className="text-sm mt-2">
                Start the conversation with the user
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "admin" ? "justify-end" : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${msg.sender === "admin"
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-800 shadow-sm border border-gray-200"
                    }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold">
                      {msg.sender === "admin" ? "You (Admin)" : "User"}
                    </span>
                    <span
                      className={`text-xs ${msg.sender === "admin"
                        ? "text-purple-200"
                        : "text-gray-400"
                        }`}
                    >
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap break-words">
                    {msg.content}
                  </p>
                  {/* Listen button (TTS/Audio) — only for voice messages */}
                  {msg.audio_base64 && (
                    <button
                      onClick={() => {
                        if (msg.audio_base64) {
                          // Play the received audio_base64 directly if it exists
                          playMessageAudio(msg.id, msg.audio_base64, true);
                        } else {
                          // Fallback to TTS for older voice messages without base64
                          playMessageAudio(msg.id, msg.content.replace(/^\ud83c\udfa4\s*/, ""));
                        }
                      }}
                      className={`mt-1.5 flex items-center gap-1.5 text-xs transition ${msg.sender === "admin"
                        ? "text-purple-200 hover:text-white"
                        : "text-blue-500 hover:text-blue-700"
                        }`}
                      title={playingAudioId === msg.id ? "Stop" : "Listen"}
                    >
                      {playingAudioId === msg.id ? (
                        <>
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                            <rect x="6" y="4" width="4" height="16" />
                            <rect x="14" y="4" width="4" height="16" />
                          </svg>
                          Pause
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                          Listen
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex gap-3">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Type your message to the user..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              disabled={loading || isRecording || handoverInfo?.status === "resolved"}
            />
            {/* Mic button */}
            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={loading && !isRecording || handoverInfo?.status === "resolved"}
              className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center transition ${isRecording
                ? "bg-red-500 text-white animate-pulse"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              title={isRecording ? "Stop recording" : "Send voice message"}
            >
              {isRecording ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="1" width="6" height="12" rx="3" />
                  <path d="M5 10a7 7 0 0 0 14 0" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                </svg>
              )}
            </button>
            <button
              onClick={handleSend}
              disabled={loading || !input.trim() || isRecording || handoverInfo?.status === "resolved"}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
          {isRecording && (
            <p className="text-sm text-red-500 mt-2 text-center animate-pulse">
              🎤 Recording... Click the stop button when done.
            </p>
          )}
          {handoverInfo?.status === "resolved" && (
            <p className="text-sm text-gray-500 mt-2 text-center">
              This handover has been resolved. You cannot send new messages.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminChat;
