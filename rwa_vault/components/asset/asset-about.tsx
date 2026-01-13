'use client'

import { AssetDetail } from '@/lib/store'

interface AssetAboutProps {
  asset: AssetDetail
}

export default function AssetAbout({ asset }: AssetAboutProps) {
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">About the Asset</h3>
      <p className="text-[#B0B0B0] leading-relaxed">{asset.description}</p>
    </div>
  )
}
