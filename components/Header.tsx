
import React from 'react';
import { Menu, Search, Mail, Bell, ChevronDown, Moon, Sun } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { user } = useUser();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 h-16 bg-[#F4F5F7] dark:bg-slate-950 lg:bg-transparent lg:px-8 px-4 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 text-slate-500 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Search Bar - Hidden on small screens */}
        <div className="hidden md:flex items-center bg-transparent border-none rounded-lg px-3 py-1.5 max-w-xs transition-all">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search here..." 
            className="bg-transparent border-none focus:outline-none text-sm ml-2 placeholder-slate-400 w-full dark:text-slate-300"
          />
        </div>
      </div>

      <div className="flex items-center space-x-3 md:space-x-6">
        <div className="flex items-center space-x-2 md:space-x-4 text-slate-500">
          <button 
            onClick={toggleTheme}
            className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500 dark:text-amber-400"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <button className="relative p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-colors">
            <Mail className="w-5 h-5" />
          </button>
          <button className="relative p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
          </button>
        </div>

        <div className="flex items-center space-x-3 cursor-pointer group">
          <img 
            src={user.profilePic} 
            alt="Profile" 
            className="w-9 h-9 rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white leading-tight">{user.name}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{user.role}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;