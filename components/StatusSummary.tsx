
import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const miniData = [
  { value: 10 }, { value: 25 }, { value: 15 }, { value: 30 }, { value: 20 }, { value: 45 }, { value: 35 }
];

const StatusSummary: React.FC = () => {
  return (
    <div className="bg-[#1F3BB3] p-8 rounded-2xl shadow-xl shadow-blue-200 relative overflow-hidden group">
      {/* Decorative background circle */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-6">Status Summary</h3>
        
        <div className="flex items-end justify-between">
          <div>
            <p className="text-blue-100 text-xs font-medium mb-1">Closed Value</p>
            <h4 className="text-4xl font-bold text-white">357</h4>
          </div>
          
          <div className="h-16 w-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={miniData}>
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#52CDFF" 
                  strokeWidth={2} 
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusSummary;
