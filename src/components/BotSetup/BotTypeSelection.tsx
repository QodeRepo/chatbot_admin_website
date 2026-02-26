import { useNavigate, useParams } from "react-router-dom";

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
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/bot/create/`, {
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
      });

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
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h2 className="text-2xl font-bold mb-6">Select Your Bot Type</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-3xl">
        {BOT_TYPES.map((bot) => (
          <button
            key={bot.value}
            onClick={() => handleBotSelect(bot.value)}
            className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition border border-gray-200 hover:border-blue-400"
          >
            <h3 className="text-lg font-semibold">{bot.label}</h3>
            <p className="text-sm text-gray-500 mt-2">
              Click to create a {bot.label}.
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BotTypeSelection;
