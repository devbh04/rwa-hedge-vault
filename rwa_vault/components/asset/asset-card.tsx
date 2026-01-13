'use client'

import AssetHeader from './asset-header'
import AssetYieldPerformance from './asset-yield-performance'
import AssetAbout from './asset-about'
import AssetLocation from './asset-location'
import LinkedVault from './linked-vault'
import AssetKeyStatistics from './asset-key-statistics'
import OnChainProof from './on-chain-proof'
import { AssetDetail } from '@/lib/store'

interface AssetCardProps {
  asset: AssetDetail
  vaultName: string
  vaultId: string
}

export default function AssetCard({ asset, vaultName, vaultId }: AssetCardProps) {
  return (
    <div className="min-h-screen bg-[#121212] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <AssetHeader asset={asset} vaultName={vaultName} vaultId={vaultId} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Historical Yield Performance */}
            <AssetYieldPerformance asset={asset} />

            {/* About the Asset */}
            <AssetAbout asset={asset} />

          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Linked Vault */}
            {asset.linkedVault && <LinkedVault asset={asset} />}

            {/* Key Statistics */}
            <AssetKeyStatistics asset={asset} />

            {/* On-Chain Proof */}
            <OnChainProof asset={asset} />
          </div>
        </div>
      </div>
    </div>
  )
}
