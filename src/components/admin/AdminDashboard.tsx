// src/components/admin/AdminDashboard.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Paper, Button, Typography } from "../../../dists";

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
  const [filter, setFilter] = useState<
    "all" | "pending" | "assigned" | "resolved"
  >("all");
  const navigate = useNavigate();

  const fetchHandovers = async () => {
    try {
      const token = sessionStorage.getItem("admin_access");

      if (!token) {
        navigate("/admin/login");
        return;
      }

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/chat/admin/handovers/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        console.log("API Response:", data);

        // Backend returns: { data: { handovers: [...] } }
        const handoversList = data?.data?.handovers ?? [];

        console.log("Parsed handovers:", handoversList);
        setHandovers(handoversList);
      } else if (response.status === 401) {
        sessionStorage.removeItem("admin_access");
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
    sessionStorage.removeItem("admin_access");
    sessionStorage.removeItem("admin_refresh");
    sessionStorage.removeItem("admin_email");
    navigate("/admin/login");
  };

  const handleAssignToMe = async (handoverId: string) => {
    try {
      const token = sessionStorage.getItem("admin_access");
      const adminEmail = sessionStorage.getItem("admin_email");

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/chat/admin/handovers/${handoverId}/assign/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ admin_email: adminEmail }),
        },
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
      const token = sessionStorage.getItem("admin_access");

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/chat/admin/handovers/${handoverId}/resolve/`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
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
        if (filter === "assigned")
          return status === "HANDOVER_ACTIVE" || status === "HANDED_OVER";
        if (filter === "resolved") return status === "HANDOVER_RESOLVED";
        return false;
      })
    : [];

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Typography
          text="Loading handovers..."
          variant="h6"
          color="text.secondary"
        />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
      {/* Header */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          boxShadow: 2,
          mb: 4,
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            mx: "auto",
            px: { xs: 2, sm: 3 },
            py: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: "white",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "primary.main",
              }}
            >
              <svg
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
              </svg>
            </Box>
            <Box>
              <Typography
                text="Admin Support"
                variant="h6"
                fontWeight={600}
                sx={{ color: "white", lineHeight: 1.2 }}
              />
              <Typography
                text={`${Array.isArray(handovers) ? handovers.length : 0} conversations`}
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.8)" }}
              />
            </Box>
          </Box>
          <Button
            label="Logout"
            onClick={handleLogout}
            variant="outlined"
            sx={{
              color: "white",
              borderColor: "rgba(255,255,255,0.5)",
              "&:hover": {
                borderColor: "white",
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          />
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 } }}>
        {/* Stats Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 2,
            mb: 4,
          }}
        >
          {/* Total Card */}
          <Paper elevation={1} sx={{ p: 3, borderRadius: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography
                  text="Total"
                  variant="body2"
                  color="text.secondary"
                  fontWeight={500}
                />
                <Typography
                  text={String(Array.isArray(handovers) ? handovers.length : 0)}
                  variant="h4"
                  fontWeight={700}
                  color="text.primary"
                />
              </Box>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: "grey.100",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "text.secondary",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </Box>
            </Box>
          </Paper>

          {/* Pending Card */}
          <Paper
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 3,
              backgroundImage: (theme) =>
                `linear-gradient(to bottom right, ${theme.palette.warning.light}, ${theme.palette.warning.main})`,
              color: "white",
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
                <Typography
                  text="Pending"
                  variant="body2"
                  sx={{ opacity: 0.9 }}
                  fontWeight={500}
                />
                <Typography
                  text={String(
                    Array.isArray(handovers)
                      ? handovers.filter(
                          (h) => h.handover_status === "PENDING_HANDOVER",
                        ).length
                      : 0,
                  )}
                  variant="h4"
                  fontWeight={700}
                  sx={{ color: "white" }}
                />
              </Box>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
              </Box>
            </Box>
          </Paper>

          {/* Active Card */}
          <Paper
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 3,
              backgroundImage: (theme) =>
                `linear-gradient(to bottom right, ${theme.palette.primary.light}, ${theme.palette.primary.main})`,
              color: "white",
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
                <Typography
                  text="Active"
                  variant="body2"
                  sx={{ opacity: 0.9 }}
                  fontWeight={500}
                />
                <Typography
                  text={String(
                    Array.isArray(handovers)
                      ? handovers.filter(
                          (h) =>
                            h.handover_status === "HANDOVER_ACTIVE" ||
                            h.handover_status === "HANDED_OVER",
                        ).length
                      : 0,
                  )}
                  variant="h4"
                  fontWeight={700}
                  sx={{ color: "white" }}
                />
              </Box>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                  <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                </svg>
              </Box>
            </Box>
          </Paper>

          {/* Resolved Card */}
          <Paper
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 3,
              backgroundImage: (theme) =>
                `linear-gradient(to bottom right, ${theme.palette.success.light}, ${theme.palette.success.main})`,
              color: "white",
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
                <Typography
                  text="Resolved"
                  variant="body2"
                  sx={{ opacity: 0.9 }}
                  fontWeight={500}
                />
                <Typography
                  text={String(
                    Array.isArray(handovers)
                      ? handovers.filter(
                          (h) => h.handover_status === "HANDOVER_RESOLVED",
                        ).length
                      : 0,
                  )}
                  variant="h4"
                  fontWeight={700}
                  sx={{ color: "white" }}
                />
              </Box>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Filters */}
        <Paper elevation={1} sx={{ p: 1, mb: 4, borderRadius: 3 }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {[
              { key: "all", label: "💬 All Chats" },
              { key: "pending", label: "⏳ Pending" },
              { key: "assigned", label: "🔵 Active" },
              { key: "resolved", label: "✅ Resolved" },
            ].map((item) => (
              <Button
                key={item.key}
                label={item.label}
                variant={filter === item.key ? "contained" : "text"}
                color={filter === item.key ? "primary" : "inherit"}
                onClick={() => setFilter(item.key as any)}
                sx={{
                  flex: 1,
                  minWidth: { xs: "calc(50% - 8px)", sm: "auto" },
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 600,
                }}
              />
            ))}
          </Box>
        </Paper>

        {/* Conversation List */}
        <Paper elevation={1} sx={{ borderRadius: 3, overflow: "hidden" }}>
          {filteredHandovers.length === 0 ? (
            <Box
              sx={{
                py: 10,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: "grey.100",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2,
                  color: "grey.400",
                }}
              >
                <svg
                  width="40"
                  height="40"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </Box>
              <Typography
                text="No conversations found"
                variant="h6"
                color="text.secondary"
              />
              <Typography
                text="New handovers will appear here"
                variant="body2"
                color="text.disabled"
                sx={{ mt: 1 }}
              />
            </Box>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {filteredHandovers.map((handover, index) => (
                <Box
                  key={handover.id}
                  onClick={() => navigate(`/admin/chat/${handover.id}`)}
                  sx={{
                    p: 2.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                    borderBottom:
                      index < filteredHandovers.length - 1
                        ? "1px solid"
                        : "none",
                    borderColor: "divider",
                    cursor: "pointer",
                    "&:hover": { bgcolor: "action.hover" },
                    transition: "background-color 0.2s",
                  }}
                >
                  {/* Avatar */}
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      backgroundImage: (theme) =>
                        `linear-gradient(to bottom right, ${theme.palette.secondary.light}, ${theme.palette.secondary.main})`,
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      flexShrink: 0,
                    }}
                  >
                    {handover.user_uuid.substring(0, 2).toUpperCase()}
                  </Box>

                  {/* Conversation Info */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 0.5,
                      }}
                    >
                      <Typography
                        text={handover.user_uuid}
                        variant="subtitle1"
                        fontWeight={600}
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      />
                      <Typography
                        text={new Date(handover.created_at).toLocaleTimeString(
                          [],
                          { hour: "2-digit", minute: "2-digit" },
                        )}
                        variant="caption"
                        color="text.secondary"
                        sx={{ flexShrink: 0, ml: 2 }}
                      />
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography
                        text={`Bot: ${handover.bot_id.substring(0, 20)}...`}
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      />
                      <Box
                        sx={{ ml: 2, flexShrink: 0, display: "flex", gap: 1 }}
                      >
                        {handover.handover_status === "PENDING_HANDOVER" && (
                          <Box
                            sx={{
                              px: 1.5,
                              py: 0.5,
                              bgcolor: "warning.light",
                              color: "warning.dark",
                              borderRadius: 4,
                            }}
                          >
                            <Typography
                              text="New"
                              variant="caption"
                              fontWeight={600}
                            />
                          </Box>
                        )}
                        {(handover.handover_status === "HANDOVER_ACTIVE" ||
                          handover.handover_status === "HANDED_OVER") && (
                          <Box
                            sx={{
                              px: 1.5,
                              py: 0.5,
                              bgcolor: "info.light",
                              color: "info.dark",
                              borderRadius: 4,
                            }}
                          >
                            <Typography
                              text="Active"
                              variant="caption"
                              fontWeight={600}
                            />
                          </Box>
                        )}
                        {handover.handover_status === "HANDOVER_RESOLVED" && (
                          <Box
                            sx={{
                              px: 1.5,
                              py: 0.5,
                              bgcolor: "success.light",
                              color: "success.dark",
                              borderRadius: 4,
                            }}
                          >
                            <Typography
                              text="Resolved"
                              variant="caption"
                              fontWeight={600}
                            />
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </Box>

                  {/* Actions */}
                  <Box
                    sx={{ display: "flex", gap: 1, flexShrink: 0 }}
                    onClick={(e: any) => e.stopPropagation()}
                  >
                    {handover.handover_status === "PENDING_HANDOVER" && (
                      <Button
                        label="Accept"
                        onClick={() => handleAssignToMe(handover.id)}
                        variant="contained"
                        color="primary"
                        sx={{
                          borderRadius: "20px",
                          px: 2,
                          py: 0.5,
                          minHeight: "32px",
                          fontSize: "0.875rem",
                        }}
                      />
                    )}
                    {(handover.handover_status === "HANDOVER_ACTIVE" ||
                      handover.handover_status === "HANDED_OVER") && (
                      <>
                        <Button
                          label="Open"
                          onClick={() => navigate(`/admin/chat/${handover.id}`)}
                          variant="contained"
                          color="success"
                          sx={{
                            borderRadius: "20px",
                            px: 2,
                            py: 0.5,
                            minHeight: "32px",
                            fontSize: "0.875rem",
                          }}
                        />
                        <Button
                          label="Resolve"
                          onClick={() => handleResolve(handover.id)}
                          variant="contained"
                          color="secondary"
                          sx={{
                            borderRadius: "20px",
                            px: 2,
                            py: 0.5,
                            minHeight: "32px",
                            fontSize: "0.875rem",
                            bgcolor: "#9333ea",
                            "&:hover": { bgcolor: "#7e22ce" },
                          }}
                        />
                      </>
                    )}
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Paper>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
