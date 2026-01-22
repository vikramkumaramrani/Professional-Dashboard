
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  isPositive: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, change, isPositive }) => {
  return (
    <div className="p-4 bg-transparent border-none">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-500 mb-1">{label}</p>
      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2">{value}</h3>
      <div className={`flex items-center space-x-1 text-xs font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
        {isPositive ? (
          <ArrowUpRight className="w-3 h-3" />
        ) : (
          <ArrowDownRight className="w-3 h-3" />
        )}
        <span>{isPositive ? '+' : ''}{change}%</span>
      </div>
    </div>
  );
};

export default StatCard;