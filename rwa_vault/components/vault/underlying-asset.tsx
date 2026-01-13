'use client'

import { MapPinIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'
import { ExternalLinkIcon, ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { AssetDetail } from '@/lib/store'

interface UnderlyingAssetProps {
  imageUrl?: string
  location: string
  issuer: string
  ltvRatio: string
  maturityDate: string
  assetClass: string
  // For asset list mode
  asset?: AssetDetail
  assetId?: string
  mode?: 'single' | 'list'
}

function AssetLogo({ imageUrl, name }: { imageUrl?: string; name: string }) {
  return (
    <div className="shrink-0">
      {imageUrl ? (
        <div className="relative h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-lg border border-[#2A2A2A]">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            unoptimized
            onError={(e) => {
              // Fallback to dollar icon if image fails to load
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              const parent = target.parentElement
              if (parent) {
                parent.innerHTML = `
                  <div class="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-[#4CAF50]">
                    <svg class="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                `
              }
            }}
          />
        </div>
      ) : (
        <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-[#4CAF50]">
          <CurrencyDollarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
        </div>
      )}
    </div>
  )
}

export default function UnderlyingAsset({
  imageUrl,
  location,
  issuer,
  ltvRatio,
  maturityDate,
  assetClass,
  asset,
  assetId,
  mode = 'single'
}: UnderlyingAssetProps) {
  // List mode - for displaying multiple assets
  if (mode === 'list' && asset) {
    return (
      <Link
        href={`/asset/${asset.id}`}
        className="block p-3 sm:p-4 transition-colors border-b border-[#2A2A2A] hover:border-[#4CAF50]/50 active:bg-[#1A1A1A]"
      >
        <div className="flex items-start gap-3 sm:gap-4">
          <AssetLogo imageUrl={imageUrl} name={asset.name} />

          <div className="flex-1 min-w-0">
            {/* Asset Name and ID */}
            <div className="mb-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <h4 className="text-base sm:text-lg font-semibold text-white line-clamp-2 sm:line-clamp-1">
                {asset.name}
              </h4>
              <span className="self-start rounded-full bg-[#2A2A2A] px-2 py-1 text-xs text-[#B0B0B0] whitespace-nowrap">
                {asset.assetId}
              </span>
            </div>

            {/* Asset Type */}
            <p className="mb-3 text-xs sm:text-sm text-[#B0B0B0]">{asset.assetType}</p>

            {/* Details Grid - Responsive */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm mb-3">
              <div>
                <div className="text-[10px] sm:text-xs text-[#B0B0B0]">ISSUER</div>
                <div className="mt-1 font-semibold text-white text-xs sm:text-sm break-words">
                  {issuer}
                </div>
              </div>
              <div>
                <div className="text-[10px] sm:text-xs text-[#B0B0B0]">LTV RATIO</div>
                <div className="mt-1 font-semibold text-white text-xs sm:text-sm">
                  {ltvRatio}
                </div>
              </div>
              <div>
                <div className="text-[10px] sm:text-xs text-[#B0B0B0]">MATURITY DATE</div>
                <div className="mt-1 font-semibold text-white text-xs sm:text-sm break-words">
                  {maturityDate}
                </div>
              </div>
              <div>
                <div className="text-[10px] sm:text-xs text-[#B0B0B0]">ASSET CLASS</div>
                <div className="mt-1 font-semibold text-white text-xs sm:text-sm break-words">
                  {assetClass}
                </div>
              </div>
            </div>

            {/* Stats - Better mobile wrapping */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1">
                <span className="text-[#B0B0B0]">APY:</span>
                <span className="font-semibold text-[#4CAF50]">
                  {asset.currentApy}%
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[#B0B0B0]">Value:</span>
                <span className="text-white whitespace-nowrap">
                  ${(asset.assetValue / 1000000).toFixed(1)}M
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[#B0B0B0]">Risk:</span>
                <span className="text-white">{asset.riskScore}</span>
              </div>
            </div>
          </div>

          {/* Arrow Icon - Hidden on mobile, visible on larger screens */}
          <ArrowRightIcon className="hidden sm:block ml-2 sm:ml-4 h-5 w-5 shrink-0 text-[#B0B0B0]" />
        </div>
      </Link>
    )
  }

  // Single mode - original display
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-4 sm:p-6">
      <h3 className="mb-4 sm:mb-6 text-base sm:text-lg font-semibold text-white">
        Underlying Asset
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        {/* Logo and Location */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <AssetLogo imageUrl={imageUrl} name={location} />
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4 text-[#B0B0B0] shrink-0" />
            <span className="text-sm font-medium text-white break-words">
              {location}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3 sm:space-y-4">
          <div>
            <div className="text-xs text-[#B0B0B0]">ISSUER</div>
            <div className="mt-1 text-base sm:text-lg font-semibold text-white break-words">
              {issuer}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#B0B0B0]">LTV RATIO</div>
            <div className="mt-1 text-base sm:text-lg font-semibold text-white">
              {ltvRatio}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#B0B0B0]">MATURITY DATE</div>
            <div className="mt-1 text-base sm:text-lg font-semibold text-white break-words">
              {maturityDate}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#B0B0B0]">ASSET CLASS</div>
            <div className="mt-1 text-base sm:text-lg font-semibold text-white break-words">
              {assetClass}
            </div>
          </div>
        </div>

        {/* Link - Full width on mobile */}
        {assetId && (
          <div className='flex items-center gap-2 text-xs sm:text-sm text-[#4CAF50] hover:underline md:col-span-2'>
            <Link href={`/asset/${assetId}`} className="break-words">
              Explore asset details
            </Link>
            <ExternalLinkIcon className="h-3 w-3 sm:h-4 sm:w-4 text-[#4CAF50] shrink-0" />
          </div>
        )}
      </div>
    </div>
  )
}
