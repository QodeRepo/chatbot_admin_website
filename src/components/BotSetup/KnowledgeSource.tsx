// src/components/BotKnowledge/KnowledgeSource.tsx
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/bot/knowledge-add/`, {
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
      });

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
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit} className="w-full max-w-lg p-6 bg-white shadow-md rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Add Knowledge Source</h2>

        <select
          value={resourceType}
          onChange={(e) => setResourceType(e.target.value)}
          className="w-full mb-3 p-2 border rounded-lg"
        >
          <option value="web">Website</option>
          <option value="pdf">PDF</option>
          <option value="docs">Document</option>
        </select>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 p-2 border rounded-lg"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-3 p-2 border rounded-lg"
        />

        <input
          type="url"
          placeholder="Resource URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full mb-3 p-2 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Save Knowledge
        </button>
      </form>
    </div>
  );
};

export default KnowledgeSource;
