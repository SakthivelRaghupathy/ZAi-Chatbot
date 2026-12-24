import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatPage from "./pages/ChatPage";
import "./index.css";

export default function App() {
  const [chats, setChats] = useState([
    { id: Date.now(), title: "New Chat" },
  ]);
  const [activeChatId, setActiveChatId] = useState(chats[0].id);

  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
  };

  return (
    <div className="app-container">
      <Sidebar
        chats={chats}
        activeId={activeChatId}
        onNewChat={createNewChat}
        onSelect={setActiveChatId}
      />

      <ChatPage activeChat={activeChatId} />
    </div>
  );
}
