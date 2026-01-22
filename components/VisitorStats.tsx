
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const VisitorStats: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const visitorsData = [
    { name: 'Completed', value: 26.8 },
    { name: 'Remaining', value: 73.2 },
  ];

  const visitsData = [
    { name: 'Completed', value: 45 },
    { name: 'Remaining', value: 55 },
  ];

  const NEUTRAL_COLOR = isDark ? '#1E293B' : '#F1F5F9';

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4 flex-1">
          <div className="relative w-16 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={visitorsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={20}
                  outerRadius={28}
                  paddingAngle={0}
                  dataKey="value"
                  startAngle={90}
                  endAngle={450}
                >
                  <Cell fill="#1F3BB3" />
                  <Cell fill={NEUTRAL_COLOR} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Visitors</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">26.80%</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 flex-1">
          <div className="relative w-16 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={visitsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={20}
                  outerRadius={28}
                  paddingAngle={0}
                  dataKey="value"
                  startAngle={90}
                  endAngle={450}
                >
                  <Cell fill="#52CDFF" />
                  <Cell fill={NEUTRAL_COLOR} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Visits per day</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">9065</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorStats;