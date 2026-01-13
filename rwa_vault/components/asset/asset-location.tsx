'use client'

import { ArrowsPointingOutIcon } from '@heroicons/react/24/outline'
import { AssetDetail } from '@/lib/store'

interface AssetLocationProps {
  asset: AssetDetail
}

export default function AssetLocation({ asset }: AssetLocationProps) {
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">Location</h3>
      <div className="relative h-64 w-full overflow-hidden rounded-lg bg-[#2A2A2A]">
        {/* Placeholder for map - in production, this would be a real map component */}
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <div className="mb-2 text-lg font-semibold text-white">
              {asset.location.split(',')[0]}
            </div>
            <div className="text-sm text-[#B0B0B0]">
              {asset.location.split(',').slice(1).join(',').trim()}
            </div>
          </div>
        </div>
        <button className="absolute right-2 top-2 rounded-lg bg-black/60 p-2 text-white hover:bg-black/80">
          <ArrowsPointingOutIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
