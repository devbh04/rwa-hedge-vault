'use client'

import { AssetDetail } from '@/lib/store'

interface AssetKeyStatisticsProps {
  asset: AssetDetail
}

export default function AssetKeyStatistics({ asset }: AssetKeyStatisticsProps) {
  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    }
    return `$${value.toLocaleString()}`
  }

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <h3 className="mb-6 text-lg font-semibold text-white">Key Statistics</h3>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="mb-1 text-xs text-[#B0B0B0]">Asset Value</div>
          <div className="text-2xl font-bold text-white">
            {formatCurrency(asset.assetValue)}
          </div>
        </div>
        <div>
          <div className="mb-1 text-xs text-[#B0B0B0]">Protection</div>
          <div className="text-2xl font-bold text-white">{asset.protection}%</div>
        </div>
        <div>
          <div className="mb-1 text-xs text-[#B0B0B0]">Maturity Date</div>
          <div className="text-2xl font-bold text-white">{asset.maturityDate}</div>
        </div>
        {asset.occupancy !== undefined && (
          <div>
            <div className="mb-1 text-xs text-[#B0B0B0]">Occupancy</div>
            <div className="text-2xl font-bold text-white">{asset.occupancy}%</div>
          </div>
        )}
      </div>
    </div>
  )
}
