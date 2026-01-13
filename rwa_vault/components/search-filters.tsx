'use client'

import { MagnifyingGlassIcon, Bars3Icon } from '@heroicons/react/24/outline'
import { useFilterStore } from '@/lib/store'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'

export default function SearchFilters() {
  const {
    searchQuery,
    setSearchQuery,
    assetType,
    setAssetType,
    yieldRange,
    setYieldRange,
    protectionLevel,
    setProtectionLevel,
    lockPeriod,
    setLockPeriod,
    resetFilters,
  } = useFilterStore()

  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Search Bar */}
      <div className="relative flex-1">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#B0B0B0]" />
        <input
          type="text"
          placeholder="Search by asset name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] py-2 pl-10 pr-4 text-white placeholder:text-[#B0B0B0] focus:border-[#4CAF50] focus:outline-none focus:ring-1 focus:ring-[#4CAF50]"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Asset Type Filter */}
        <Select value={assetType} onValueChange={setAssetType}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Asset Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Assets</SelectItem>
            <SelectItem value="real-estate">Real Estate</SelectItem>
            <SelectItem value="bonds">Bonds</SelectItem>
            <SelectItem value="invoices">Invoices</SelectItem>
            <SelectItem value="infrastructure">Infrastructure</SelectItem>
            <SelectItem value="treasury">Treasury</SelectItem>
          </SelectContent>
        </Select>

        {/* Protection Level Filter */}
        <Select value={protectionLevel} onValueChange={setProtectionLevel}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Protection Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Protection</SelectItem>
            <SelectItem value="insurance">Insurance</SelectItem>
            <SelectItem value="stable">Stable</SelectItem>
            <SelectItem value="collateral">Collateral</SelectItem>
            <SelectItem value="sovereign">Sovereign</SelectItem>
          </SelectContent>
        </Select>

        {/* Lock Period Filter */}
        <Select value={lockPeriod} onValueChange={setLockPeriod}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Lock Period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Period</SelectItem>
            <SelectItem value="no-lock">No Lock</SelectItem>
            <SelectItem value="1-month">1 Month</SelectItem>
            <SelectItem value="3-months">3 Months</SelectItem>
            <SelectItem value="6-months">6 Months</SelectItem>
            <SelectItem value="12-months">12 Months</SelectItem>
            <SelectItem value="24-months">24 Months</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort Button */}
        <Button
          variant="outline"
          className="border-[#2A2A2A] bg-[#1E1E1E] text-white hover:border-[#4CAF50]"
        >
          <Bars3Icon className="mr-2 h-5 w-5" />
          <span>Sort</span>
        </Button>
      </div>
    </div>
  )
}
