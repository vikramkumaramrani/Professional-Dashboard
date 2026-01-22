
import React from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  FileText, 
  BarChart3, 
  Table, 
  Grid, 
  User, 
  FileSearch,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  isMobile: boolean;
  activeView: string;
  onNavigate: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, isMobile, activeView, onNavigate }) => {
  const menuSections = [
    {
      title: "",
      items: [
        { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
      ]
    },
    {
      title: "UI ELEMENTS",
      items: [
        { label: 'UI Elements', icon: <Layers className="w-5 h-5" />, hasSub: true },
      ]
    },
    {
      title: "FORMS AND DATAS",
      items: [
        { label: 'Form elements', icon: <FileText className="w-5 h-5" />, hasSub: true },
        { label: 'Charts', icon: <BarChart3 className="w-5 h-5" />, hasSub: true },
        { label: 'Tables', icon: <Table className="w-5 h-5" />, hasSub: true },
        { label: 'Icons', icon: <Grid className="w-5 h-5" />, hasSub: true },
      ]
    },
    {
      title: "PAGES",
      items: [
        { label: 'User Pages', icon: <User className="w-5 h-5" />, hasSub: true },
      ]
    },
    {
      title: "HELP",
      items: [
        { label: 'Documentation', icon: <FileSearch className="w-5 h-5" /> },
      ]
    }
  ];

  return (
    <aside className={`
      fixed lg:static inset-y-0 left-0 z-30
      transition-all duration-300 ease-in-out
      ${isOpen ? 'w-64' : 'w-0 lg:w-0'} 
      ${isMobile && !isOpen ? '-translate-x-full' : 'translate-x-0'}
      bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto scrollbar-hide
    `}>
      <div className="flex flex-col h-full min-w-[256px]">
        {/* Logo */}
        <div className="p-6 flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#1F3BB3] rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Star<span className="text-[#1F3BB3]">Admin</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-6 pb-10">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              {section.title && (
                <p className="px-2 pb-2 text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  {section.title}
                </p>
              )}
              {section.items.map((item, itemIdx) => {
                const isActive = activeView === item.label;
                return (
                  <div key={itemIdx} className="group">
                    <button 
                      onClick={() => onNavigate(item.label)}
                      className={`
                        w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all
                        ${isActive 
                          ? 'bg-[#1F3BB3] text-white shadow-lg shadow-blue-500/10' 
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
                      `}
                    >
                      <div className="flex items-center space-x-3">
                        {item.icon}
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {item.hasSub && (
                        <ChevronRight className={`w-4 h-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition-transform ${isActive ? 'text-white' : ''}`} />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;