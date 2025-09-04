// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/auth/SignUp";
import CompanySetup from "./components/BotSetup/CompanySetup";
import BotTypeSelection from "./components/BotSetup/BotTypeSelection";
import KnowledgeSource from "./components/BotSetup/KnowledgeSource";
import ChatBotUI from "./components/BotSetup/ChatBotUI";

function App() {
  return (
    <Router>
      <Routes>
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
      </Routes>
    </Router>
  );
}

export default App;

