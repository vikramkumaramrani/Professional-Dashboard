
import React from 'react';
import * as Icons from 'lucide-react';

const IconsView: React.FC = () => {
  const iconList = Object.keys(Icons).slice(0, 48); // Show first 48 for demo

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Icons Library</h2>
        <p className="text-slate-500 text-sm">Powered by Lucide React icons.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {iconList.map((iconName) => {
          const IconComponent = (Icons as any)[iconName];
          return (
            <div key={iconName} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center hover:border-blue-200 hover:shadow-md transition-all group">
              <div className="p-3 bg-slate-50 text-slate-500 rounded-xl mb-3 group-hover:bg-blue-50 group-hover:text-[#1F3BB3] transition-colors">
                {IconComponent && <IconComponent className="w-6 h-6" />}
              </div>
              <span className="text-[10px] font-medium text-slate-400 text-center truncate w-full">{iconName}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IconsView;
