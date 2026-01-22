
import React from 'react';
import { Settings, Shield, Bell, Database, Globe, Cpu, RefreshCw, LogOut } from 'lucide-react';

const actions = [
  { icon: <Settings className="w-5 h-5" />, label: 'System Settings', desc: 'Manage your global preferences' },
  { icon: <Shield className="w-5 h-5" />, label: 'Security & Privacy', desc: 'Configure auth and permissions' },
  { icon: <Bell className="w-5 h-5" />, label: 'Notifications', desc: 'Set up alerts and email digests' },
  { icon: <Database className="w-5 h-5" />, label: 'Data Export', desc: 'Download your dashboard data' },
  { icon: <Globe className="w-5 h-5" />, label: 'API Keys', desc: 'Integration endpoints management' },
  { icon: <Cpu className="w-5 h-5" />, label: 'System Status', desc: 'Server health and performance' },
];

const MoreView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {actions.map((action, idx) => (
          <button 
            key={idx} 
            className="flex flex-col items-start p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all text-left group"
          >
            <div className="p-3 bg-blue-50 text-[#1F3BB3] rounded-xl mb-4 group-hover:bg-[#1F3BB3] group-hover:text-white transition-colors">
              {action.icon}
            </div>
            <h4 className="text-base font-bold text-slate-900 mb-1">{action.label}</h4>
            <p className="text-xs text-slate-500">{action.desc}</p>
          </button>
        ))}
      </div>

      <div className="bg-slate-900 p-8 rounded-2xl text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-2">Upgrade to Enterprise</h3>
            <p className="text-slate-400 text-sm max-w-md">Unlock advanced features including real-time collaboration, custom integrations, and priority support.</p>
          </div>
          <button className="px-8 py-3 bg-[#1F3BB3] hover:bg-blue-700 text-white rounded-xl font-bold transition-all whitespace-nowrap">
            Upgrade Now
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      </div>
    </div>
  );
};

export default MoreView;
