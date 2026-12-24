import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Send, 
  Menu, 
  Plus, 
  Search, 
  Check, 
  ArrowDown 
} from 'lucide-react';

const ChatPage = () => {
  // State for messages
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'user', 
      text: 'hi' 
    },
    { 
      id: 2, 
      sender: 'ai', 
      text: 'Greetings\n\nExplanation:\nPython is a high-level, general-purpose programming language. Its design philosophy emphasizes code readability with the use of significant indentation.' 
    }
  ]);
  
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000); 
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: inputText }]);
    setInputText('');
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        sender: 'ai', 
        text: "I am ZAi. I can help you with coding, design, and answering your questions." 
      }]);
    }, 800);
  };

  return (
    <div className="flex h-screen w-full bg-black text-white font-sans overflow-hidden">
      
      {/* SIDEBAR (Dark Gray) */}
      <div className="w-[280px] bg-[#1e1e1e] flex flex-col flex-shrink-0 border-r border-gray-800">
        <div className="p-4">
          <button className="p-2 hover:bg-gray-700 rounded-md text-gray-400 mb-4">
            <Menu size={20} />
          </button>

          <button className="w-full flex items-center gap-3 bg-[#2d2d2d] hover:bg-gray-700 text-gray-300 px-4 py-3 rounded-full transition-colors mb-6">
            <Plus size={18} />
            <span className="text-sm font-medium">New chat</span>
          </button>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-transparent border border-gray-700 rounded-md py-2 pl-9 pr-3 text-sm text-gray-300 focus:outline-none focus:border-gray-500"
            />
          </div>

          <div className="flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-350px)]">
            <div className="text-xs font-semibold text-gray-500 mb-2 px-2">Recent</div>
            {['Python Definition', 'React Components', 'UI Design Doubts'].map((chat, idx) => (
              <button key={idx} className="text-left px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-md truncate transition-colors">
                {chat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto p-4 border-t border-gray-700 bg-[#1e1e1e]">
          <button 
            onClick={scrollToBottom}
            className="w-full flex items-center justify-center gap-2 mb-4 text-xs text-gray-400 hover:text-white py-2 rounded hover:bg-gray-700 transition-all"
          >
            <ArrowDown size={14} />
            <span>Scroll to Bottom</span>
          </button>

          <div className="flex items-center gap-3 p-2 hover:bg-gray-700 rounded-md cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">S</div>
            <div className="text-sm font-medium text-white">Sakthi</div>
          </div>
        </div>
      </div>

      {/* CHAT AREA (Black) */}
      <div className="flex-1 flex flex-col bg-black relative min-w-0">
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-900 bg-black sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="text-lg font-medium text-gray-200">ZAi GPT 1.0</span>
          </div>
          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800">
             <span className="font-bold text-blue-400 text-xs">ZAi</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-800">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 flex-shrink-0 flex items-center justify-center mt-1">
                    <span className="text-white text-[10px] font-bold">Z</span>
                  </div>
                )}

                <div className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user' 
                      ? 'bg-[#2f2f2f] text-white rounded-tr-sm' 
                      : 'text-gray-100 pl-0'
                  }`}>
                    {msg.text}
                  </div>

                  {/* FIXED COPY BUTTON (No Down Arrow) */}
                  <div className="mt-1 flex items-center gap-2 h-6 opacity-60 hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleCopy(msg.text, msg.id)}
                      className="text-gray-500 hover:text-white transition-colors cursor-pointer"
                      title="Copy text"
                    >
                      {copiedId === msg.id ? <Check size={14} className="text-green-500"/> : <Copy size={14} />}
                    </button>
                  </div>
                </div>

                {msg.sender === 'user' && (
                   <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center mt-1 text-xs">S</div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        </div>

        <div className="p-4 bg-black">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-center bg-[#1e1e1e] rounded-full px-4 py-3 border border-gray-700 focus-within:border-gray-500 transition-all shadow-lg">
              <button className="p-2 text-gray-400 hover:text-white bg-gray-800/50 rounded-full mr-2 transition-colors">
                <Plus size={20} />
              </button>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask with ZAi..."
                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-base"
              />
              <button 
                onClick={handleSend}
                className={`ml-2 p-2 rounded-full transition-all ${
                  inputText.trim() ? 'bg-white text-black' : 'bg-gray-700 text-gray-400'
                }`}
              >
                {inputText.trim() ? <Send size={18} className="ml-0.5" /> : <Send size={18} />}
              </button>
            </div>
            <div className="text-center mt-3">
              <p className="text-xs text-gray-500">ZAi can make mistakes, so double-check it.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChatPage;