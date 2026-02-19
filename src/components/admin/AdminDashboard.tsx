// src/components/admin/AdminDashboard.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface Handover {
  id: string;
  user_uuid: string;
  bot_id: string;
  session_id: string;
  handover_status: string;
  is_bot_active: boolean;
  handover_reason?: string;
  assigned_agent_email?: string;
  assigned_at?: string;
  created_at: string;
  repetitive_question_count?: number;
  confusion_indicator_count?: number;
}

const AdminDashboard = () => {
  const [handovers, setHandovers] = useState<Handover[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "assigned" | "resolved">("all");
  const navigate = useNavigate();

  const fetchHandovers = async () => {
    try {
      const token = localStorage.getItem("admin_access");
      
      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await fetch("http://localhost:8000/api/chat/admin/handovers/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log("API Response:", data);
        
        // Handle different response formats
        let handoversList = [];
        if (Array.isArray(data)) {
          handoversList = data;
        } else if (data.data && data.data.handovers && Array.isArray(data.data.handovers)) {
          handoversList = data.data.handovers;
        } else if (data.handovers && Array.isArray(data.handovers)) {
          handoversList = data.handovers;
        } else if (data.data && Array.isArray(data.data)) {
          handoversList = data.data;
        } else if (data.results && Array.isArray(data.results)) {
          handoversList = data.results;
        }
        
        console.log("Parsed handovers:", handoversList);
        setHandovers(handoversList);
      } else if (response.status === 401) {
        localStorage.removeItem("admin_access");
        navigate("/admin/login");
      } else {
        console.error("Failed to fetch handovers", response.status);
      }
    } catch (error) {
      console.error("Error fetching handovers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHandovers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_access");
    localStorage.removeItem("admin_refresh");
    localStorage.removeItem("admin_email");
    navigate("/admin/login");
  };

  const handleAssignToMe = async (handoverId: string) => {
    try {
      const token = localStorage.getItem("admin_access");
      const adminEmail = localStorage.getItem("admin_email");

      const response = await fetch(
        `http://localhost:8000/api/chat/admin/handovers/${handoverId}/assign/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ admin_email: adminEmail }),
        }
      );

      if (response.ok) {
        fetchHandovers(); // Refresh list
        navigate(`/admin/chat/${handoverId}`);
      } else {
        alert("Failed to assign handover");
      }
    } catch (error) {
      console.error("Error assigning handover:", error);
    }
  };

  const handleResolve = async (handoverId: string) => {
    if (!confirm("Are you sure you want to resolve this handover?")) return;

    try {
      const token = localStorage.getItem("admin_access");

      const response = await fetch(
        `http://localhost:8000/api/chat/admin/handovers/${handoverId}/resolve/`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        fetchHandovers(); // Refresh list
        alert("✅ Handover resolved successfully");
      } else {
        alert("Failed to resolve handover");
      }
    } catch (error) {
      console.error("Error resolving handover:", error);
    }
  };

  // Ensure handovers is always an array before filtering
  const filteredHandovers = Array.isArray(handovers) 
    ? handovers.filter((h) => {
        if (filter === "all") return true;
        const status = h.handover_status;
        if (filter === "pending") return status === "PENDING_HANDOVER";
        if (filter === "assigned") return status === "HANDOVER_ACTIVE" || status === "HANDED_OVER";
        if (filter === "resolved") return status === "HANDOVER_RESOLVED";
        return false;
      })
    : [];

  const getStatusBadge = (status: string) => {
    const styles = {
      PENDING_HANDOVER: "bg-yellow-100 text-yellow-800",
      HANDED_OVER: "bg-orange-100 text-orange-800",
      HANDOVER_ACTIVE: "bg-blue-100 text-blue-800",
      HANDOVER_RESOLVED: "bg-green-100 text-green-800",
    };
    return styles[status as keyof typeof styles] || "bg-gray-100 text-gray-800";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading handovers...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* WhatsApp-style Header */}
      <div className="bg-[#075E54] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-[#075E54]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold">Admin Support</h1>
                <p className="text-xs text-green-100">
                  {Array.isArray(handovers) ? handovers.length : 0} conversations
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition backdrop-blur-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats Cards - WhatsApp Style */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 font-medium">Total</div>
                <div className="text-3xl font-bold text-gray-800">
                  {Array.isArray(handovers) ? handovers.length : 0}
                </div>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-5 rounded-2xl shadow-md hover:shadow-lg transition text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium opacity-90">Pending</div>
                <div className="text-3xl font-bold">
                  {Array.isArray(handovers) ? handovers.filter((h) => h.handover_status === "PENDING_HANDOVER").length : 0}
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-5 rounded-2xl shadow-md hover:shadow-lg transition text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium opacity-90">Active</div>
                <div className="text-3xl font-bold">
                  {Array.isArray(handovers) ? handovers.filter((h) => h.handover_status === "HANDOVER_ACTIVE" || h.handover_status === "HANDED_OVER").length : 0}
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                  <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-5 rounded-2xl shadow-md hover:shadow-lg transition text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium opacity-90">Resolved</div>
                <div className="text-3xl font-bold">
                  {Array.isArray(handovers) ? handovers.filter((h) => h.handover_status === "HANDOVER_RESOLVED").length : 0}
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Filters - WhatsApp Style */}
        <div className="bg-white rounded-2xl shadow-md p-2 mb-4">
          <div className="flex gap-2">
            {[
              { key: "all", label: "All Chats", icon: "💬" },
              { key: "pending", label: "Pending", icon: "⏳" },
              { key: "assigned", label: "Active", icon: "🔵" },
              { key: "resolved", label: "Resolved", icon: "✅" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key as any)}
                className={`flex-1 px-4 py-3 rounded-xl font-medium transition ${
                  filter === item.key
                    ? "bg-[#075E54] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation List - WhatsApp Style */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {filteredHandovers.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">No conversations found</p>
              <p className="text-gray-400 text-sm mt-1">New handovers will appear here</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredHandovers.map((handover) => (
                <div
                  key={handover.id}
                  className="p-4 hover:bg-gray-50 transition cursor-pointer"
                  onClick={() => navigate(`/admin/chat/${handover.id}`)}
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {handover.user_uuid.substring(0, 2).toUpperCase()}
                    </div>

                    {/* Conversation Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {handover.user_uuid}
                        </h3>
                        <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                          {new Date(handover.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500 truncate">
                          Bot: {handover.bot_id.substring(0, 20)}...
                        </p>
                        <div className="flex items-center gap-2 ml-2">
                          {handover.handover_status === "PENDING_HANDOVER" && (
                            <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                              New
                            </span>
                          )}
                          {(handover.handover_status === "HANDOVER_ACTIVE" || handover.handover_status === "HANDED_OVER") && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                              Active
                            </span>
                          )}
                          {handover.handover_status === "HANDOVER_RESOLVED" && (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                              Resolved
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                      {handover.handover_status === "PENDING_HANDOVER" && (
                        <button
                          onClick={() => handleAssignToMe(handover.id)}
                          className="px-4 py-2 bg-[#075E54] text-white rounded-full text-sm font-medium hover:bg-[#064e46] transition"
                        >
                          Accept
                        </button>
                      )}
                      {(handover.handover_status === "HANDOVER_ACTIVE" || handover.handover_status === "HANDED_OVER") && (
                        <>
                          <button
                            onClick={() => navigate(`/admin/chat/${handover.id}`)}
                            className="px-4 py-2 bg-[#25D366] text-white rounded-full text-sm font-medium hover:bg-[#20bd5a] transition"
                          >
                            Open
                          </button>
                          <button
                            onClick={() => handleResolve(handover.id)}
                            className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-medium hover:bg-purple-700 transition"
                          >
                            Resolve
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
