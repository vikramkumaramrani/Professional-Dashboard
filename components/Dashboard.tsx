
import React, { useState } from 'react';
import { Share2, Printer, Download, ChevronDown, Calendar, Settings, Plus } from 'lucide-react';
import StatCard from './StatCard';
import PerformanceChart from './PerformanceChart';
import StatusSummary from './StatusSummary';
import VisitorStats from './VisitorStats';
import DailyTaskGoal from './DailyTaskGoal';
import AudiencesView from './AudiencesView';
import DemographicsView from './DemographicsView';
import MoreView from './MoreView';
import QuickAddModal from './modals/QuickAddModal';
import SettingsDrawer from './drawers/SettingsDrawer';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const stats = [
    { label: 'Bounce Rate', value: '32.53%', change: -0.5, isPositive: false },
    { label: 'Page Views', value: '7,682', change: 0.1, isPositive: true },
    { label: 'New Sessions', value: '68.8', change: -68.8, isPositive: false },
    { label: 'Avg. Time on Site', value: '2m:35s', change: 0.8, isPositive: true },
    { label: 'New Sessions', value: '68.8', change: -68.8, isPositive: false },
    { label: 'Avg. Time on Site', value: '2m:35s', change: 0.8, isPositive: true },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <PerformanceChart />
            </div>
            <div className="space-y-6">
              <StatusSummary />
              <VisitorStats />
              <DailyTaskGoal />
            </div>
          </div>
        );
      case 'Audiences':
        return <AudiencesView />;
      case 'Demographics':
        return <DemographicsView />;
      case 'More':
        return <MoreView />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-light text-slate-500 dark:text-slate-400">
            Good Morning, <span className="font-bold text-slate-900 dark:text-white">Laju</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-500 mt-1 text-sm">Your performance summary this week</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <span>Select Category</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg divide-x divide-slate-200 dark:divide-slate-800">
            <button className="px-3 py-2 text-slate-600 dark:text-slate-400">
              <Calendar className="w-4 h-4" />
            </button>
            <input 
              type="text" 
              defaultValue="11/02/2022" 
              className="px-4 py-2 text-sm text-slate-600 dark:text-slate-300 focus:outline-none w-32 bg-transparent"
            />
          </div>
        </div>
      </div>

      {/* Tabs and Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex space-x-6">
          {['Overview', 'Audiences', 'Demographics', 'More'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-semibold pb-4 -mb-4 transition-all duration-300 ${
                activeTab === tab 
                  ? 'text-[#1F3BB3] border-b-2 border-[#1F3BB3]' 
                  : 'text-slate-500 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 border-b-2 border-transparent'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Share2 className="w-3 h-3" />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Printer className="w-3 h-3" />
            <span>Print</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-1.5 bg-[#1F3BB3] text-white rounded-lg text-xs font-semibold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all">
            <Download className="w-3 h-3" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>

      {/* Main Content Area */}
      {renderContent()}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-30">
        <button 
          onClick={() => setIsQuickAddOpen(true)}
          className="w-12 h-12 bg-white dark:bg-slate-800 text-[#1F3BB3] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform border border-slate-100 dark:border-slate-700 group relative"
          title="Add Quick Task"
        >
          <Plus className="w-6 h-6" />
          <span className="absolute right-full mr-4 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Add Task</span>
        </button>
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="w-12 h-12 bg-[#1F3BB3] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group relative"
          title="Quick Settings"
        >
          <Settings className="w-6 h-6" />
          <span className="absolute right-full mr-4 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Settings</span>
        </button>
      </div>

      {/* Interactivity Components */}
      <QuickAddModal isOpen={isQuickAddOpen} onClose={() => setIsQuickAddOpen(false)} />
      <SettingsDrawer isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default Dashboard;
