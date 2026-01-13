'use client'

import {
  ChartBarIcon,
  LockClosedIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

interface KeyMetricsProps {
  netApy: number
  totalValueLocked: number
  cap: number
  riskScore: string
  riskDescription: string
}

export default function KeyMetrics({
  netApy,
  totalValueLocked,
  cap,
  riskScore,
  riskDescription
}: KeyMetricsProps) {
  return (
    <div className="overflow-x-auto">
      <div className="flex justify-between gap-2 md:gap-4">
        {/* Net APY */}
        <div className="relative w-1/3 rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-1 py-3 md:p-6 text-center md:text-left">
          {/* Icon – desktop only */}
          <ChartBarIcon className="absolute right-4 top-4 hidden h-5 w-5 text-[#B0B0B0] md:block" />

          {/* Title */}
          <div className="text-xs md:text-sm text-[#B0B0B0]">
            Net APY
          </div>

          {/* Value */}
          <div className="mt-1 md:mt-2 text-xl md:text-3xl font-bold text-[#4CAF50]">
            {netApy}%
          </div>

          {/* Description – desktop only */}
          <div className="mt-1 hidden text-xs text-[#B0B0B0] md:block">
            Variable rate based on performance
          </div>
        </div>

        {/* TVL */}
        <div className="relative w-1/3 rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-1 py-3 md:p-6 text-center md:text-left">
          <LockClosedIcon className="absolute right-4 top-4 hidden h-5 w-5 text-[#B0B0B0] md:block" />

          <div className="text-xs md:text-sm text-[#B0B0B0]">
            Value Locked
          </div>

          <div className="mt-1 md:mt-2 text-xl md:text-3xl font-bold text-white">
            ${(totalValueLocked / 1_000_000).toFixed(1)}M
          </div>

          <div className="mt-1 hidden text-xs text-[#B0B0B0] md:block">
            Cap: ${(cap / 1_000_000).toFixed(1)}M
          </div>
        </div>

        {/* Risk Score */}
        <div className="relative w-1/3 rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-1 py-3 md:p-6 text-center md:text-left">
          <ShieldCheckIcon className="absolute right-4 top-4 hidden h-5 w-5 text-[#B0B0B0] md:block" />

          <div className="text-xs md:text-sm text-[#B0B0B0]">
            Risk Score
          </div>

          <div className="mt-1 md:mt-2 text-xl md:text-3xl font-bold text-blue-400">
            {riskScore}
          </div>

          <div className="mt-1 hidden text-xs text-[#B0B0B0] md:block">
            {riskDescription}
          </div>
        </div>
      </div>
    </div>
  )
}
