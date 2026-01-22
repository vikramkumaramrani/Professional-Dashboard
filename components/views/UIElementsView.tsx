
import React from 'react';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const UIElementsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">UI Elements</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">A collection of common interface components.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Buttons */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 bg-[#1F3BB3] text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">Primary</button>
            <button className="px-6 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Secondary</button>
            <button className="px-6 py-2 bg-emerald-500 text-white rounded-lg text-sm font-semibold hover:bg-emerald-600 transition-colors">Success</button>
            <button className="px-6 py-2 bg-rose-500 text-white rounded-lg text-sm font-semibold hover:bg-rose-600 transition-colors">Danger</button>
            <button className="px-6 py-2 border border-[#1F3BB3] text-[#1F3BB3] rounded-lg text-sm font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">Outline</button>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Alerts</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50 rounded-xl text-blue-700 dark:text-blue-300">
              <Info className="w-5 h-5" />
              <span className="text-sm">Heads up! This is an informative alert.</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/50 rounded-xl text-emerald-700 dark:text-emerald-300">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">Great job! Everything is working smoothly.</span>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800/50 rounded-xl text-rose-700 dark:text-rose-300">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">Attention! Something needs your review.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UIElementsView;