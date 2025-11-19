'use client';

import { Token } from '../types';
import { XMarkIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { formatDistanceToNow } from 'date-fns';

interface TokenModalProps {
  token: Token | null;
  onClose: () => void;
}

export default function TokenModal({ token, onClose }: TokenModalProps) {
  if (!token) return null;

  const getRiskColor = (score: number) => {
    if (score < 40) return 'text-green-500';
    if (score < 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getRiskLabel = (score: number) => {
    if (score < 40) return 'Low Risk';
    if (score < 70) return 'Medium Risk';
    return 'High Risk';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">{token.name}</h2>
            <p className="text-gray-400">{token.symbol}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Current Liquidity</p>
              <p className="text-2xl font-bold text-white">${token.currentLiquidityUSD.toLocaleString()}</p>
              <p className="text-sm text-green-400 mt-1">
                +${(token.currentLiquidityUSD - token.initialLiquidityUSD).toLocaleString()} from initial
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-sm text-gray-400 mb-2">24h Volume</p>
              <p className="text-2xl font-bold text-white">${token.volume24h.toLocaleString()}</p>
              <p className="text-sm text-purple-400 mt-1">
                {((token.volume24h / token.currentLiquidityUSD) * 100).toFixed(1)}% of liquidity
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Unique Holders</p>
              <p className="text-2xl font-bold text-white">{token.uniqueHolders.toLocaleString()}</p>
              <p className="text-sm text-blue-400 mt-1">Growing community</p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">Risk Assessment</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Overall Risk Score</span>
                  <span className={`text-lg font-bold ${getRiskColor(token.riskScore)}`}>
                    {token.riskScore}/100 - {getRiskLabel(token.riskScore)}
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      token.riskScore < 40 ? 'bg-green-500' : token.riskScore < 70 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${token.riskScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Audit Status</p>
                  <p className="text-white font-medium capitalize">{token.auditStatus}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Social Sentiment</p>
                  <p className="text-white font-medium">{token.sentimentScore}/100</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">Social Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Social Score</p>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full"
                      style={{ width: `${token.socialScore}%` }}
                    ></div>
                  </div>
                  <span className="text-white font-medium">{token.socialScore}/100</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Sentiment Score</p>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${token.sentimentScore}%` }}
                    ></div>
                  </div>
                  <span className="text-white font-medium">{token.sentimentScore}/100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">Contract Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-1">Contract Address</p>
                <div className="flex items-center space-x-2">
                  <code className="text-sm font-mono text-white bg-gray-900 px-3 py-2 rounded flex-1">
                    {token.contractAddress}
                  </code>
                  <a
                    href={`https://explorer.monad.xyz/address/${token.contractAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300"
                  >
                    <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Deployment Transaction</p>
                <div className="flex items-center space-x-2">
                  <code className="text-sm font-mono text-white bg-gray-900 px-3 py-2 rounded flex-1 truncate">
                    {token.deploymentTxHash}
                  </code>
                  <a
                    href={`https://explorer.monad.xyz/tx/${token.deploymentTxHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300"
                  >
                    <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Detected</p>
                <p className="text-white">{formatDistanceToNow(token.monitoredAt, { addSuffix: true })}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
              Create Alert for {token.symbol}
            </button>
            <button className="flex-1 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium border border-gray-700">
              View on Explorer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
