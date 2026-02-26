// src/components/admin/AdminLogin.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/accounts/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Admin login successful!");

        // Store tokens in sessionStorage (tab-scoped, cleared on close)
        // instead of localStorage to reduce XSS attack surface
        sessionStorage.setItem("admin_access", data.access);
        sessionStorage.setItem("admin_refresh", data.refresh);
        sessionStorage.setItem("admin_email", formData.email);

        setTimeout(() => {
          navigate("/admin/dashboard");
        }, 500);
      } else {
        setMessage(`❌ ${data.detail || "Invalid credentials"}`);
      }
    } catch (error) {
      setMessage("⚠️ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 bg-white shadow-2xl rounded-2xl"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-purple-100 p-4 rounded-full">
            <svg
              className="w-12 h-12 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
          Admin Login
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Access the handover management dashboard
        </p>

        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login to Admin Panel"}
        </button>

        {message && (
          <p
            className={`mt-4 text-center text-sm ${message.includes("✅") ? "text-green-600" : "text-red-600"
              }`}
          >
            {message}
          </p>
        )}

        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-purple-600 hover:text-purple-800 text-sm"
          >
            ← Back to User Portal
          </a>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
