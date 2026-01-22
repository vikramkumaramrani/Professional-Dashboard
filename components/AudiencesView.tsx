
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const segmentData = [
  { name: 'New Users', value: 4000, color: '#1F3BB3' },
  { name: 'Returning', value: 3000, color: '#52CDFF' },
  { name: 'Active', value: 2000, color: '#81C784' },
  { name: 'Inactive', value: 1000, color: '#FFD54F' },
];

const growthData = [
  { month: 'Jan', users: 2400 },
  { month: 'Feb', users: 1398 },
  { month: 'Mar', users: 9800 },
  { month: 'Apr', users: 3908 },
  { month: 'May', users: 4800 },
  { month: 'Jun', users: 3800 },
];

const AudiencesView: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-1">User Growth</h3>
        <p className="text-sm text-slate-400 mb-6">Monthly active users growth report</p>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
              <Tooltip cursor={{ fill: '#F8FAFC' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="users" fill="#1F3BB3" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-1">User Segments</h3>
        <p className="text-sm text-slate-400 mb-6">Distribution by user type</p>
        <div className="space-y-6">
          {segmentData.map((segment, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-600">{segment.name}</span>
                <span className="font-bold text-slate-900">{segment.value.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${(segment.value / 10000) * 100}%`, backgroundColor: segment.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AudiencesView;
