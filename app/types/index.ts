export interface Token {
  contractAddress: string;
  chainId: number;
  symbol: string;
  name: string;
  deploymentTxHash: string;
  monitoredAt: number;
  initialLiquidityUSD: number;
  currentLiquidityUSD: number;
  uniqueHolders: number;
  socialScore: number;
  sentimentScore: number;
  riskScore: number;
  auditStatus: 'verified' | 'pending' | 'unverified';
  priceChange24h: number;
  volume24h: number;
}

export interface AlertConfiguration {
  id: string;
  alertName: string;
  minLiquidity: number;
  minHolders: number;
  minSocialScoreIncrease: number;
  deliveryMethod: 'push' | 'email' | 'webhook';
  enabled: boolean;
}

export interface SocialMention {
  platform: 'twitter' | 'telegram' | 'discord' | 'reddit';
  text: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  timestamp: number;
}
