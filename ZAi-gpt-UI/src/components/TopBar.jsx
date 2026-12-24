import React from 'react';
import { Menu, Moon, Sun } from 'lucide-react'; // Make sure lucide-react is installed

const Topbar = ({ toggleSidebar, theme, toggleTheme }) => {
  return (
    <div className="h-16 flex items-center justify-between px-4 sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      
      {/* Left: Sidebar Toggle & Title */}
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleSidebar} 
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-[#2d2d2d] text-gray-600 dark:text-gray-300 transition-colors"
        >
          <Menu size={20} />
        </button>
        <span className="font-semibold text-gray-700 dark:text-gray-200 text-lg">
          ZAi GPT 1.0
        </span>
      </div>

      {/* Right: Theme Toggle */}
      <button 
        onClick={toggleTheme} 
        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#2d2d2d] text-gray-600 dark:text-yellow-400 transition-colors"
      >
        {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </div>
  );
};

export default Topbar;