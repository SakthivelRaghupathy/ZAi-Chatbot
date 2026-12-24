export default function Sidebar({ isOpen, onToggle, onNewChat }) {
  return (
    <div className={`sidebar ${isOpen ? "" : "closed"}`}>
      {/* HEADER */}
      <div className="sidebar-header">
        <img
          src="/logo.png"
          alt="ZAi"
          className="logo-img"
        />
        <strong>ZAi GPT</strong>
      </div>

      {/* NEW CHAT */}
      <button className="new-chat-btn" onClick={onNewChat}>
        ➕ New chat
      </button>

      {/* SEARCH (UI only for now) */}
      <div className="search-bar">
        <input placeholder="Search chats..." disabled />
      </div>

      {/* HISTORY (STATIC – READY FOR FUTURE) */}
      <div className="history-list">
        <div className="history-item active">New Chat</div>
      </div>

      {/* USER */}
      <div className="user-profile">
        <div className="avatar user">S</div>
        <span>Sakthi</span>
      </div>
    </div>
  );
}
