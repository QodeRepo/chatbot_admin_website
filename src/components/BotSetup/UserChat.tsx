// src/components/BotSetup/UserChat.tsx
import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";

interface Message {
  role: "user" | "bot" | "admin" | "system";
  content: string;
  timestamp: Date;
}

type HandoverStatus = "bot_active" | "handover_pending" | "handover_active" | "handover_resolved";

const UserChat = () => {
  const { botId } = useParams<{ botId: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [handoverStatus, setHandoverStatus] = useState<HandoverStatus>("bot_active");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pollingIntervalRef = useRef<number | null>(null);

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
        const response = await fetch("http://localhost:8000/api/chat/session/create/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bot_uuid: botId,
            user_uuid: localStorage.getItem("user_uuid") || crypto.randomUUID(),
            metadata: { channel: "web" },
          }),
        });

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
            content: "⚠️ Failed to initialize chat session. Please refresh the page.",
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

  // Start polling for admin messages when in handover
  useEffect(() => {
    if (handoverStatus === "handover_active" && sessionToken) {
      // Poll every 3 seconds for admin messages
      pollingIntervalRef.current = setInterval(() => {
        // In real implementation, you'd have an endpoint to check for new admin messages
        // For now, we'll handle this through the stream response
      }, 3000);
    } else {
      // Clear polling when not in handover
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    }

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, [handoverStatus, sessionToken]);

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
      const response = await fetch("http://localhost:8000/api/chat/chatbot/stream/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionToken}`,
        },
        body: JSON.stringify({
          question: input,
          bot_uuid: botId,
        }),
      });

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
                  content: "🤝 Your conversation is being transferred to a human agent for better assistance.",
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

          // Check if this was an admin message response
          if (handoverStatus === "handover_pending" && botResponse.includes("Please wait while a human agent")) {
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

  const getMessageStyle = (role: Message["role"]) => {
    switch (role) {
      case "user":
        return "bg-blue-600 text-white ml-auto";
      case "admin":
        return "bg-purple-600 text-white mr-auto";
      case "bot":
        return "bg-gray-200 text-gray-800 mr-auto";
      case "system":
        return "bg-yellow-100 text-yellow-800 mx-auto text-center";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const getStatusBadge = () => {
    switch (handoverStatus) {
      case "bot_active":
        return (
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            🤖 Bot Active
          </span>
        );
      case "handover_pending":
        return (
          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
            ⏳ Connecting to Agent...
          </span>
        );
      case "handover_active":
        return (
          <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
            👤 Human Agent Active
          </span>
        );
      case "handover_resolved":
        return (
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            ✅ Resolved
          </span>
        );
    }
  };

  if (!sessionToken) {
    return (
      <div className="fixed bottom-4 right-4 w-96 max-h-[600px] flex items-center justify-center bg-white shadow-lg rounded-xl p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 max-h-[600px] flex flex-col bg-white shadow-2xl rounded-xl overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-lg">Customer Support</h3>
          {getStatusBadge()}
        </div>
        <p className="text-xs text-blue-100">
          {handoverStatus === "handover_active"
            ? "You're chatting with a human agent"
            : "Powered by AI"}
        </p>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">👋</span>
            </div>
            <p className="text-gray-600 font-medium">Hi! How can I help you today?</p>
            <p className="text-sm text-gray-500 mt-2">
              Ask me anything about our products or services
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : msg.role === "system" ? "justify-center" : "justify-start"
            }`}
          >
            <div className={`p-3 rounded-2xl max-w-[80%] ${getMessageStyle(msg.role)}`}>
              {msg.role === "admin" && (
                <div className="text-xs font-semibold mb-1 text-purple-200">
                  👤 Human Agent
                </div>
              )}
              {msg.role === "bot" && (
                <div className="text-xs font-semibold mb-1 text-gray-600">
                  🤖 Bot
                </div>
              )}
              <p className="whitespace-pre-wrap break-words text-sm">{msg.content}</p>
              <div
                className={`text-xs mt-1 ${
                  msg.role === "user" || msg.role === "admin"
                    ? "text-white/70"
                    : msg.role === "system"
                    ? "text-yellow-700"
                    : "text-gray-500"
                }`}
              >
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="p-3 rounded-2xl bg-gray-200 text-gray-800 max-w-[80%]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
                </div>
                <span className="text-sm">
                  {handoverStatus === "handover_active" ? "Agent is typing..." : "Thinking..."}
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="bg-white border-t p-3">
        {handoverStatus === "handover_active" && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 mb-2 text-xs text-purple-800">
            💬 You're chatting with a human agent who will assist you
          </div>
        )}
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder={
              handoverStatus === "handover_active"
                ? "Message the agent..."
                : "Type your message..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">
          Press Enter to send • Shift + Enter for new line
        </p>
      </div>
    </div>
  );
};

export default UserChat;
