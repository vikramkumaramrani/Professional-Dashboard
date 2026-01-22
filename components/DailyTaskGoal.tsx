
import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

const DailyTaskGoal: React.FC = () => {
  const completedTasks = 7;
  const totalTasks = 10;
  const targetPercentage = (completedTasks / totalTasks) * 100;
  
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(targetPercentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [targetPercentage]);

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Daily Task Goal</h3>
        <span className="text-xs font-bold text-[#1F3BB3] bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-md">
          {Math.round(progress)}%
        </span>
      </div>
      
      <div className="flex items-center space-x-4 mb-4">
        <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        </div>
        <div>
          <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
            {completedTasks} <span className="text-slate-400 dark:text-slate-500 font-normal text-sm">/ {totalTasks} tasks</span>
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Keep it up! You're almost there.</p>
        </div>
      </div>

      <div className="relative w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-[#1F3BB3] rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(31,59,179,0.5)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="flex justify-between mt-2">
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Progress</span>
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Today</span>
      </div>
    </div>
  );
};

export default DailyTaskGoal;