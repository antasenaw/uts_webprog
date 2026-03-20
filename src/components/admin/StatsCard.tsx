import React from 'react';
import Card from '../common/Card';

interface StatsCardProps {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'red' | 'amber';
}

const colorMap = {
  blue: 'text-blue-600 bg-blue-50',
  green: 'text-green-600 bg-green-50',
  red: 'text-red-600 bg-red-50',
  amber: 'text-amber-600 bg-amber-50',
};

export default function StatsCard({ label, value, icon, color = 'blue' }: StatsCardProps) {
  return (
    <Card className="flex items-center justify-between">
      <div>
        <p className="text-text-soft text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-text-main mt-2">{value}</p>
      </div>
      {icon && (
        <div className={`p-3 rounded-lg ${colorMap[color]}`}>
          {icon}
        </div>
      )}
    </Card>
  );
}
