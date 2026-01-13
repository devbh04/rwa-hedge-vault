'use client'

import { LinkIcon } from 'lucide-react'
import { AssetDetail } from '@/lib/store'

interface OnChainProofProps {
  asset: AssetDetail
}

export default function OnChainProof({ asset }: OnChainProofProps) {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 5)}...${address.slice(-4)}`
  }

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <div className="mb-4 flex items-center gap-2">
        <LinkIcon className="h-4 w-4 text-[#4CAF50]" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#4CAF50]">
          On-Chain Proof
        </h3>
      </div>
      <div className="space-y-2">
        <div>
          <div className="mb-1 text-xs text-[#B0B0B0]">Address</div>
          <div className="font-mono text-sm text-white">
            {formatAddress(asset.onChainAddress)}
          </div>
        </div>
        <div>
          <div className="mb-1 text-xs text-[#B0B0B0]">Last Update</div>
          <div className="text-sm text-[#B0B0B0]">{asset.lastUpdate}</div>
        </div>
      </div>
    </div>
  )
}
