
import React from 'react';
import { X, Moon, Sun, Bell, Shield, Smartphone, Globe, Mail } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ isOpen, onClose }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm animate-in fade-in duration-300" 
          onClick={onClose}
        />
      )}
      
      <div className={`
        fixed top-0 right-0 h-full w-full max-w-sm z-50 bg-white dark:bg-slate-900 shadow-2xl transition-transform duration-300 ease-in-out border-l border-slate-100 dark:border-slate-800
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h3>
              <p className="text-xs text-slate-500">Configure your dashboard experience</p>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Theme Section */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Interface Theme</h4>
              <button 
                onClick={toggleTheme}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-300 transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white dark:bg-slate-900 rounded-xl text-[#1F3BB3] dark:text-amber-400 shadow-sm">
                    {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Dark Appearance</p>
                    <p className="text-xs text-slate-500">Currently: {theme.toUpperCase()}</p>
                  </div>
                </div>
                <div className={`w-12 h-6 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-[#1F3BB3]' : 'bg-slate-200 dark:bg-slate-700'}`}>
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>

            {/* Notifications Section */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Preferences</h4>
              <div className="space-y-2">
                <SettingsToggle icon={<Bell className="w-4 h-4" />} label="Email Notifications" defaultChecked />
                <SettingsToggle icon={<Smartphone className="w-4 h-4" />} label="Push Alerts" defaultChecked />
                <SettingsToggle icon={<Shield className="w-4 h-4" />} label="Private Profile" />
                <SettingsToggle icon={<Globe className="w-4 h-4" />} label="Public Search" />
              </div>
            </div>

            {/* Account Info Section */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System</h4>
              <div className="p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                <div className="flex items-center space-x-3 mb-2">
                  <Mail className="w-4 h-4 text-[#1F3BB3]" />
                  <p className="text-xs font-bold text-slate-900 dark:text-blue-100">Automatic Backups</p>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-blue-200/60 leading-relaxed">
                  Daily database snapshots are taken at 04:00 AM UTC. No action required.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-slate-100 dark:border-slate-800">
            <button className="w-full py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all flex items-center justify-center space-x-2">
              <span>Save All Changes</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const SettingsToggle: React.FC<{ icon: React.ReactNode, label: string, defaultChecked?: boolean }> = ({ icon, label, defaultChecked = false }) => {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors">
      <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
        <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg">{icon}</div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <input 
        type="checkbox" 
        checked={checked} 
        onChange={() => setChecked(!checked)}
        className="w-4 h-4 text-[#1F3BB3] rounded border-slate-300 focus:ring-[#1F3BB3]"
      />
    </div>
  );
};

export default SettingsDrawer;
