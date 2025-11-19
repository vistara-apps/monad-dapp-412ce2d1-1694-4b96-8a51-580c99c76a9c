'use client';

import { FunnelIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  filterRisk: string;
  onFilterRiskChange: (value: string) => void;
}

export default function FilterBar({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  filterRisk,
  onFilterRiskChange,
}: FilterBarProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search tokens by name or symbol..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-gray-900 text-white pl-10 pr-4 py-3 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
          />
        </div>

        <div className="flex gap-4">
          <div className="relative">
            <FunnelIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-gray-900 text-white pl-10 pr-8 py-3 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 appearance-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="trending">Most Trending</option>
              <option value="volume">Highest Volume</option>
              <option value="liquidity">Highest Liquidity</option>
            </select>
          </div>

          <select
            value={filterRisk}
            onChange={(e) => onFilterRiskChange(e.target.value)}
            className="bg-gray-900 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 appearance-none cursor-pointer"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk (&lt;40)</option>
            <option value="medium">Medium Risk (40-70)</option>
            <option value="high">High Risk (&gt;70)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
