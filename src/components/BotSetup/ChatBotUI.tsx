// src/components/BotSetup/ChatBotUI.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";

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
      const response = await fetch("http://localhost:8000/api/bot/ask-demo/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: input, bot_id: botId }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [...prev, { role: "bot", content: data.answer || "No answer returned." }]);
      } else {
        const errorMsg = data.detail || data.error || "Unknown error";
        setMessages((prev) => [...prev, { role: "bot", content: `❌ Error: ${errorMsg}` }]);
      }
    } catch (error) {
      console.error("Demo chat error:", error);
      setMessages((prev) => [...prev, { role: "bot", content: "⚠️ Error contacting bot server." }]);
    }

    setInput("");
    setLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 max-h-[500px] flex flex-col bg-white shadow-lg rounded-xl overflow-hidden text-sm">
      {/* Header */}
      <div className="bg-blue-600 text-white p-2 text-center font-semibold">
        Demo Bot 🤖
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50">
        {messages.length === 0 && (
          <div className="p-2 rounded-lg bg-gray-200 text-gray-800">
            Hi! I'm a demo bot. Ask me anything! 🤖
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`p-2 rounded-xl max-w-[70%] break-words ${
                msg.role === "user" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="p-2 rounded-xl bg-gray-200 text-gray-800 max-w-[70%]">
              🤔 Thinking...
            </div>
          </div>
        )}
      </div>

      {/* Input box */}
      <div className="flex border-t p-2 bg-white">
        <input
          type="text"
          className="flex-1 border rounded-lg px-2 py-1 mr-2 text-sm"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-3 rounded-lg disabled:opacity-50 text-sm"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default ChatBotUI;
