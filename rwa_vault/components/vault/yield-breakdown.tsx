'use client'

import { InformationCircleIcon } from '@heroicons/react/24/outline'

interface YieldBreakdownProps {
  grossYield: number
  hedgingCost: number
  netYield: number
}

export default function YieldBreakdown({
  grossYield,
  hedgingCost,
  netYield
}: YieldBreakdownProps) {
  return (
    <div className="relative overflow-x-auto">
      <div className="flex flex-nowrap items-center justify-center gap-2 md:gap-4">
        {/* Gross Yield */}
        <div className="min-w-[90px] rounded-lg border border-[#2A2A2A] bg-[#121212] p-2 md:p-4 text-center">
          <div className="text-[10px] md:text-xs text-[#B0B0B0]">
            GROSS YIELD
          </div>
          <div className="mt-1 md:mt-2 text-lg md:text-2xl font-bold text-white">
            {grossYield}%
          </div>
          <div className="mt-0.5 text-[10px] md:text-xs text-[#B0B0B0]">
            Asset Performance
          </div>
        </div>

        {/* Minus */}
        <div className="text-xl md:text-3xl font-bold text-[#B0B0B0]">
          −
        </div>

        {/* Hedging Cost */}
        <div className="min-w-[90px] rounded-lg border border-[#2A2A2A] bg-[#121212] p-2 md:p-4 text-center">
          <div className="text-[10px] md:text-xs text-[#B0B0B0]">
            HEDGING COST
          </div>
          <div className="mt-1 md:mt-2 text-lg md:text-2xl font-bold text-red-500">
            -{hedgingCost}%
          </div>
          <div className="mt-0.5 text-[10px] md:text-xs text-[#B0B0B0]">
            Option Premium
          </div>
        </div>

        {/* Equals */}
        <div className="text-xl md:text-3xl font-bold text-[#B0B0B0]">
          =
        </div>

        {/* Net Yield */}
        <div className="min-w-[90px] rounded-lg border border-[#4CAF50] bg-[#121212] p-2 md:p-4 text-center">
          <div className="text-[10px] md:text-xs text-[#B0B0B0]">
            NET YIELD
          </div>
          <div className="mt-1 md:mt-2 text-lg md:text-2xl font-bold text-[#4CAF50]">
            {netYield}%
          </div>
          <div className="mt-0.5 text-[10px] md:text-xs text-[#B0B0B0]">
            User Profit
          </div>
        </div>
      </div>
    </div>
  )
}
