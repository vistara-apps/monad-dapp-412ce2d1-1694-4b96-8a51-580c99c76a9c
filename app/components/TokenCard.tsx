'use client';

import { Token } from '../types';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/outline';
import { formatDistanceToNow } from 'date-fns';

interface TokenCardProps {
  token: Token;
  onClick: () => void;
}

export default function TokenCard({ token, onClick }: TokenCardProps) {
  const getRiskColor = (score: number) => {
    if (score < 40) return 'text-green-500';
    if (score < 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getAuditBadge = (status: string) => {
    const colors = {
      verified: 'bg-green-500 bg-opacity-20 text-green-400 border-green-500',
      pending: 'bg-yellow-500 bg-opacity-20 text-yellow-400 border-yellow-500',
      unverified: 'bg-gray-500 bg-opacity-20 text-gray-400 border-gray-500',
    };
    return colors[status as keyof typeof colors];
  };

  return (
    <div
      onClick={onClick}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all cursor-pointer hover:shadow-lg hover:shadow-purple-500 hover:shadow-opacity-20"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-xl font-bold text-white">{token.symbol}</h3>
            <span className={`px-2 py-1 rounded text-xs border ${getAuditBadge(token.auditStatus)}`}>
              {token.auditStatus}
            </span>
          </div>
          <p className="text-sm text-gray-400">{token.name}</p>
        </div>
        <div className="text-right">
          <div className={`flex items-center space-x-1 ${token.priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {token.priceChange24h >= 0 ? (
              <ArrowTrendingUpIcon className="w-5 h-5" />
            ) : (
              <ArrowTrendingDownIcon className="w-5 h-5" />
            )}
            <span className="font-bold">{Math.abs(token.priceChange24h).toFixed(1)}%</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">24h change</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">Liquidity</p>
          <p className="text-lg font-bold text-white">${(token.currentLiquidityUSD / 1000).toFixed(0)}K</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">Volume 24h</p>
          <p className="text-lg font-bold text-white">${(token.volume24h / 1000).toFixed(0)}K</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Holders</p>
          <p className="text-sm font-semibold text-white">{token.uniqueHolders.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Social Score</p>
          <p className="text-sm font-semibold text-purple-400">{token.socialScore}/100</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Risk Score</p>
          <p className={`text-sm font-semibold ${getRiskColor(token.riskScore)}`}>{token.riskScore}/100</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <ClockIcon className="w-4 h-4" />
          <span>Detected {formatDistanceToNow(token.monitoredAt, { addSuffix: true })}</span>
        </div>
        <button className="text-purple-400 hover:text-purple-300 text-sm font-medium">
          View Details →
        </button>
      </div>
    </div>
  );
}
