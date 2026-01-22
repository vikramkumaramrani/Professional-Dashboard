
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { useTheme } from '../context/ThemeContext';

const data = [
  { name: 'SUN', thisWeek: 150, lastWeek: 80 },
  { name: 'MON', thisWeek: 220, lastWeek: 140 },
  { name: 'TUE', thisWeek: 130, lastWeek: 300 },
  { name: 'WED', thisWeek: 180, lastWeek: 150 },
  { name: 'THU', thisWeek: 140, lastWeek: 200 },
  { name: 'FRI', thisWeek: 240, lastWeek: 270 },
  { name: 'SAT', thisWeek: 200, lastWeek: 180 },
];

const PerformanceChart: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm h-full transition-colors duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Performance Line Chart</h2>
          <p className="text-sm text-slate-400 dark:text-slate-500">Weekly traffic comparison analytics</p>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-[#1F3BB3]"></span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">This week</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-[#52CDFF]"></span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Last week</span>
          </div>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorThis" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1F3BB3" stopOpacity={isDark ? 0.3 : 0.1}/>
                <stop offset="95%" stopColor="#1F3BB3" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorLast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#52CDFF" stopOpacity={isDark ? 0.3 : 0.1}/>
                <stop offset="95%" stopColor="#52CDFF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1E293B' : '#F1F5F9'} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: isDark ? '#64748B' : '#94A3B8' }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: isDark ? '#64748B' : '#94A3B8' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                borderRadius: '12px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                color: isDark ? '#F1F5F9' : '#1E293B'
              }}
              itemStyle={{ color: isDark ? '#F1F5F9' : '#1E293B' }}
            />
            <Area 
              type="monotone" 
              dataKey="thisWeek" 
              stroke="#1F3BB3" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorThis)" 
            />
            <Area 
              type="monotone" 
              dataKey="lastWeek" 
              stroke="#52CDFF" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorLast)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;