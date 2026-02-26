// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/auth/SignUp";
import CompanySetup from "./components/BotSetup/CompanySetup";
import BotTypeSelection from "./components/BotSetup/BotTypeSelection";
import KnowledgeSource from "./components/BotSetup/KnowledgeSource";
import ChatBotUI from "./components/BotSetup/ChatBotUI";
import UserChat from "./components/BotSetup/UserChat";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminChat from "./components/admin/AdminChat";

function App() {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<Signup/>} />
        <Route path="/workspace/:workspaceId/company-setup" element={<CompanySetup/>} />
         <Route
          path="/workspace/:workspaceId/select-bot-type"
          element={<BotTypeSelection/>}
        />
        <Route
          path="/workspace/:workspaceId/knowledge-base/:botId"
          element={<KnowledgeSource/>}
        />
        <Route
          path="/workspace/:workspaceId/chat/:botId"
          element={<ChatBotUI/>}
        />
        <Route
          path="/workspace/:workspaceId/user-chat/:botId"
          element={<UserChat/>}
        />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin/>} />
        <Route path="/admin/dashboard" element={<AdminDashboard/>} />
        <Route path="/admin/chat/:handoverId" element={<AdminChat/>} />
      </Routes>
    </Router>
  );
}

export default App;

