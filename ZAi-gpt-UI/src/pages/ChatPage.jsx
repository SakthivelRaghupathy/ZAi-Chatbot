import { useState, useRef, useEffect } from "react";
import Sidebar from '../components/Sidebar';

const API_BASE_URL = "http://localhost:5000";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const bottomRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleRun = async () => {
    if (!prompt.trim() || isLoading) return;

    const userMessage = {
      type: "user",
      text: prompt
    };

    setMessages(prev => [...prev, userMessage]);
    setPrompt("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage.text
        })
      });

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();

      setMessages(prev => [
        ...prev,
        { type: "ai", text: data.reply }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { type: "ai", text: "❌ Connection lost. Backend not responding." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onNewChat={() => setMessages([])}
      />

      <div className="main-content">
        {/* TOP BAR */}
        <div className="topbar">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <span>ZAi GPT 1.0</span>
          <span>🌙</span>
        </div>

        {/* CHAT AREA */}
        <div className="chat-scroll-area">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`message-row ${msg.type}`}
            >
              <div className={`avatar ${msg.type}`}>
                {msg.type === "user" ? "U" : "Z"}
              </div>

              <div className={`msg-bubble ${msg.type}`}>
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message-row ai">
              <div className="avatar ai">Z</div>
              <div className="msg-bubble ai">ZAi is thinking...</div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* INPUT AREA */}
        <div className="input-area">
          <div className="input-container">
            <input
              className="input-box"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRun()}
              placeholder="Ask with ZAi..."
            />
            <button
              className="run-btn"
              onClick={handleRun}
              disabled={isLoading}
            >
              ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
