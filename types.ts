
// Fix: Import React to resolve 'Cannot find namespace React' error when using React.ReactNode
import React from 'react';

export interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
  children?: NavItem[];
}

export interface StatData {
  label: string;
  value: string;
  change: number;
  isPositive: boolean;
}

export interface ChartDataPoint {
  name: string;
  thisWeek: number;
  lastWeek: number;
}