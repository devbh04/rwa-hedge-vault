'use client'

import VaultCard from '@/components/vault-card'
import SearchFilters from '@/components/search-filters'
import MarketIndices from '@/components/market-indices'
import AssetsCarousel from '@/components/assets-carousel'

const vaults = [
  {
    id: 'prime-real-estate',
    name: 'Prime Real Estate',
    subtitle: 'Fund IV',
    assetType: 'REAL ESTATE',
    tag: 'Trending' as const,
    apy: 8.2,
    filled: 12500000,
    total: 15000000,
    lockPeriod: '90 Days',
    hedgeType: 'Insurance' as const,
    protectionLevel: 'High' as const,
    yieldData: [
      { month: 'Jan', yield: 7.8 },
      { month: 'Feb', yield: 8.0 },
      { month: 'Mar', yield: 8.1 },
      { month: 'Apr', yield: 8.2 },
      { month: 'May', yield: 8.2 },
    ]
  },
  {
    id: 'corp-bond-yield',
    name: 'Corp Bond Yield',
    subtitle: 'Plus Series',
    assetType: 'BOND',
    tag: 'Stable' as const,
    apy: 5.5,
    filled: 4500000,
    total: 10000000,
    lockPeriod: '30 Days',
    hedgeType: 'Stable' as const,
    protectionLevel: 'Medium' as const,
    yieldData: [
      { month: 'Jan', yield: 5.3 },
      { month: 'Feb', yield: 5.4 },
      { month: 'Mar', yield: 5.5 },
      { month: 'Apr', yield: 5.5 },
      { month: 'May', yield: 5.5 },
    ]
  },
  {
    id: 'invoice-alpha',
    name: 'Invoice Alpha',
    subtitle: 'High Yield',
    assetType: 'INVOICE',
    tag: 'Hot' as const,
    apy: 12.4,
    filled: 2800000,
    total: 3000000,
    lockPeriod: '180 Days',
    hedgeType: 'Collateral' as const,
    protectionLevel: 'High' as const,
    yieldData: [
      { month: 'Jan', yield: 11.8 },
      { month: 'Feb', yield: 12.0 },
      { month: 'Mar', yield: 12.2 },
      { month: 'Apr', yield: 12.3 },
      { month: 'May', yield: 12.4 },
    ]
  },
  {
    id: 'treasury-bill',
    name: 'Treasury Bill',
    subtitle: 'Gov Backed',
    assetType: 'GOV BOND',
    tag: 'Safe' as const,
    apy: 4.8,
    filled: 10000000,
    total: 50000000,
    lockPeriod: 'None',
    hedgeType: 'Sovereign' as const,
    protectionLevel: 'Max' as const,
    yieldData: [
      { month: 'Jan', yield: 4.6 },
      { month: 'Feb', yield: 4.7 },
      { month: 'Mar', yield: 4.8 },
      { month: 'Apr', yield: 4.8 },
      { month: 'May', yield: 4.8 },
    ]
  },
  {
    id: 'diversified-pool',
    name: 'Diversified Pool',
    subtitle: 'Balanced',
    assetType: 'MIXED',
    tag: 'New' as const,
    apy: 7.1,
    filled: 200000,
    total: 4000000,
    lockPeriod: '60 Days',
    hedgeType: 'Mixed' as const,
    protectionLevel: 'High' as const,
    yieldData: [
      { month: 'Jan', yield: 6.8 },
      { month: 'Feb', yield: 7.0 },
      { month: 'Mar', yield: 7.1 },
      { month: 'Apr', yield: 7.1 },
      { month: 'May', yield: 7.1 },
    ]
  },
  {
    id: 'emerging-infra',
    name: 'Emerging Infra',
    subtitle: 'Opportunity',
    assetType: 'EQUITY',
    tag: 'High Risk' as const,
    apy: 15.8,
    filled: 2000000,
    total: 2000000,
    lockPeriod: '365 Days',
    hedgeType: 'FX' as const,
    protectionLevel: 'Low' as const,
    isSoldOut: true,
    yieldData: [
      { month: 'Jan', yield: 14.5 },
      { month: 'Feb', yield: 15.0 },
      { month: 'Mar', yield: 15.5 },
      { month: 'Apr', yield: 15.7 },
      { month: 'May', yield: 15.8 },
    ]
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#121212] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Market Indices */}
        <MarketIndices />

        {/* Assets Carousel */}
        <AssetsCarousel />

        {/* Header Section */}
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <h1 className="mb-2 text-xl font-bold text-white md:text-3xl">
              Available Vaults
            </h1>
            <p className="text-[#B0B0B0]">
              Secure your yield with hedged real-world asset strategies. Total Value Locked: $45,230,000
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-2 items-center">
            <div className="text-sm text-[#B0B0B0]">ACTIVE VAULTS</div>
            <div className="text-sm font-bold text-white">12</div>
          </div>
        </div>

        {/* Search and Filters */}
        <SearchFilters />

        {/* Vaults Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vaults.map((vault, index) => (
            <VaultCard key={index} {...vault} />
          ))}
        </div>
      </div>
    </div>
  )
}
