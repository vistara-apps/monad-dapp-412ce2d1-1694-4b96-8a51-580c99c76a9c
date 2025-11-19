'use client';

import { ChartBarIcon, FireIcon, ShieldCheckIcon, BellAlertIcon } from '@heroicons/react/24/outline';

export default function StatsOverview() {
  const stats = [
    {
      label: 'Tokens Monitored',
      value: '1,247',
      change: '+23',
      icon: ChartBarIcon,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
    {
      label: 'Trending Now',
      value: '18',
      change: '+5',
      icon: FireIcon,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500',
    },
    {
      label: 'Verified Audits',
      value: '342',
      change: '+12',
      icon: ShieldCheckIcon,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
    },
    {
      label: 'Active Alerts',
      value: '7',
      change: '+2',
      icon: BellAlertIcon,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.bgColor} bg-opacity-20 rounded-lg flex items-center justify-center`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <span className="text-sm text-green-400 font-medium">{stat.change}</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
          <p className="text-sm text-gray-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
