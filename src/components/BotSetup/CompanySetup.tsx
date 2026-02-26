import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const CompanySetup = () => {
  const navigate = useNavigate();
  const { workspaceId } = useParams(); // 👈 get workspace id from URL

  const [formData, setFormData] = useState({
    company_name: "",
    website_url: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const token = localStorage.getItem("access");

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/accounts/company-profile/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            workspace_id: workspaceId, // 👈 send workspace id
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Company profile created! Collecting info...");

        setTimeout(() => {
          navigate(`/workspace/${workspaceId}/select-bot-type`);
        }, 1000);
      } else {
        setMessage(`❌ ${JSON.stringify(data)}`);
      }
    } catch (error) {
      setMessage("⚠️ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm p-6 bg-white shadow-md rounded-2xl"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Company Setup</h2>

        <input
          type="text"
          name="company_name"
          placeholder="Company Name"
          value={formData.company_name}
          onChange={handleChange}
          required
          className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />

        <input
          type="url"
          name="website_url"
          placeholder="Website URL"
          value={formData.website_url}
          onChange={handleChange}
          required
          className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          {loading ? "Collecting info..." : "Save & Collect Info"}
        </button>

        {message && (
          <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
        )}
      </form>
    </div>
  );
};

export default CompanySetup;
