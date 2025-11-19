'use client';

import { useState, useMemo } from 'react';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import FilterBar from './components/FilterBar';
import TokenCard from './components/TokenCard';
import TokenModal from './components/TokenModal';
import { mockTokens } from './data/mockTokens';
import { Token } from './types';

export default function Page() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterRisk, setFilterRisk] = useState('all');
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const filteredAndSortedTokens = useMemo(() => {
    let filtered = mockTokens.filter((token) => {
      const matchesSearch =
        token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.symbol.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRisk =
        filterRisk === 'all' ||
        (filterRisk === 'low' && token.riskScore < 40) ||
        (filterRisk === 'medium' && token.riskScore >= 40 && token.riskScore < 70) ||
        (filterRisk === 'high' && token.riskScore >= 70);

      return matchesSearch && matchesRisk;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.monitoredAt - a.monitoredAt;
        case 'trending':
          return b.socialScore - a.socialScore;
        case 'volume':
          return b.volume24h - a.volume24h;
        case 'liquidity':
          return b.currentLiquidityUSD - a.currentLiquidityUSD;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, sortBy, filterRisk]);

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Trending Tokens</h2>
          <p className="text-gray-400">Real-time monitoring of new token deployments on Monad Testnet</p>
        </div>

        <StatsOverview />

        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortBy={sortBy}
          onSortChange={setSortBy}
          filterRisk={filterRisk}
          onFilterRiskChange={setFilterRisk}
        />

        {filteredAndSortedTokens.length === 0 ? (
          <div className="bg-gray-800 rounded-xl p-12 border border-gray-700 text-center">
            <p className="text-gray-400 text-lg">No tokens found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedTokens.map((token) => (
              <TokenCard
                key={token.contractAddress}
                token={token}
                onClick={() => setSelectedToken(token)}
              />
            ))}
          </div>
        )}
      </main>

      <TokenModal token={selectedToken} onClose={() => setSelectedToken(null)} />
    </div>
  );
}
