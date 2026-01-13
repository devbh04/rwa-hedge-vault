'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ShieldCheckIcon,
  LockClosedIcon,
  CheckIcon,
  ScaleIcon,
  LinkIcon,
  StarIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Button } from './ui/button'

export type VaultTag = 'Trending' | 'Stable' | 'Hot' | 'New' | 'High Risk' | 'Safe' | 'Sold Out'

export type HedgeType = 'Insurance' | 'Stable' | 'Collateral' | 'Sovereign' | 'Mixed' | 'FX'

export type ProtectionLevel = 'High' | 'Medium' | 'Low' | 'Max'

export interface VaultCardProps {
  id?: string
  name: string
  subtitle: string
  assetType: string
  tag?: VaultTag
  apy: number
  filled: number
  total: number
  lockPeriod: string
  hedgeType: HedgeType
  protectionLevel: ProtectionLevel
  isSoldOut?: boolean
  yieldData?: Array<{ month: string; yield: number }>
}

const tagColors: Record<VaultTag, string> = {
  'Trending': 'bg-[#4CAF50] text-white',
  'Stable': 'bg-purple-500 text-white',
  'Hot': 'bg-orange-500 text-white',
  'New': 'bg-blue-400 text-white',
  'High Risk': 'bg-red-500 text-white',
  'Safe': 'bg-blue-600 text-white',
  'Sold Out': 'bg-pink-500 text-white'
}

const protectionIcons: Record<ProtectionLevel, React.ReactNode> = {
  'High': <ShieldCheckIcon className="h-4 w-4 text-[#4CAF50]" />,
  'Medium': <ShieldCheckIcon className="h-4 w-4 text-yellow-500" />,
  'Low': <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />,
  'Max': <CheckIcon className="h-4 w-4 text-[#4CAF50]" />
}

const hedgeIcons: Record<HedgeType, React.ReactNode> = {
  'Insurance': <CheckIcon className="h-4 w-4 text-blue-500" />,
  'Stable': <ScaleIcon className="h-4 w-4 text-purple-500" />,
  'Collateral': <LinkIcon className="h-4 w-4 text-purple-500" />,
  'Sovereign': <StarIcon className="h-4 w-4 text-[#4CAF50]" />,
  'Mixed': (
    <svg className="h-4 w-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  'FX': (
    <svg className="h-4 w-4 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

// Default yield data for charts
const defaultYieldData = [
  { month: 'Jan', yield: 7.5 },
  { month: 'Feb', yield: 7.8 },
  { month: 'Mar', yield: 8.0 },
  { month: 'Apr', yield: 8.1 },
  { month: 'May', yield: 8.0 },
]

const imageUrl = 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM='

export default function VaultCard({
  id,
  name,
  subtitle,
  assetType,
  tag,
  apy,
  filled,
  total,
  lockPeriod,
  hedgeType,
  protectionLevel,
  isSoldOut = false,
  yieldData = defaultYieldData
}: VaultCardProps) {
  const [showYieldHistory, setShowYieldHistory] = useState(false)
  const fillPercentage = (filled / total) * 100
  const vaultId = id || name.toLowerCase().replace(/\s+/g, '-')
  const displayTag = isSoldOut ? 'Sold Out' : tag

  // Calculate chart domain based on yield data
  const minYield = Math.min(...yieldData.map(d => d.yield))
  const maxYield = Math.max(...yieldData.map(d => d.yield))
  const chartMin = Math.max(0, minYield - 0.5)
  const chartMax = maxYield + 0.5

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6 transition-all hover:border-[#4CAF50]/50 hover:shadow-lg hover:shadow-[#4CAF50]/10">
      {/* Header with Image and Tag */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-lg">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <p className="text-xs font-medium uppercase text-[#B0B0B0]">{assetType}</p>
          </div>
        </div>
        {displayTag && (
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${tagColors[displayTag]}`}>
            {displayTag}
          </span>
        )}
      </div>

      {/* Yield Section with Toggle */}
      <div className="mb-4">
        {!showYieldHistory ? (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-white">{apy}%</div>
                <div className="text-xs text-[#B0B0B0]">Expected Yield</div>
              </div>
              <button
                onClick={() => setShowYieldHistory(true)}
                className="text-xs text-[#4CAF50] hover:underline"
              >
                View Yield History
              </button>
            </div>
                  {/* Protection, Hedge, Lock Icons */}
      <div className="mb-4 grid grid-cols-3 gap-2 text-xs bg-black rounded-2xl p-2 border border-white/20">
        <div className="flex flex-col items-center gap-1 p-2">
          {protectionIcons[protectionLevel]}
          <span className="text-[#B0B0B0]">{protectionLevel}</span>
        </div>
        <div className="flex flex-col items-center gap-1 border-x p-2">
          {hedgeIcons[hedgeType]}
          <span className="text-[#B0B0B0]">{hedgeType}</span>
        </div>
        <div className="flex flex-col items-center gap-1 p-2">
          <LockClosedIcon className="h-4 w-4 text-orange-500" />
          <span className="text-[#B0B0B0]">{lockPeriod}</span>
        </div>
      </div>
          </div>
        ) : (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="text-sm font-medium text-white">Yield Performance</div>
              <button
                onClick={() => setShowYieldHistory(false)}
                className="text-xs text-[#4CAF50] hover:underline"
              >
                Hide Chart
              </button>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yieldData}>
                  <XAxis
                    dataKey="month"
                    stroke="#B0B0B0"
                    style={{ fontSize: '10px' }}
                    tick={{ fill: '#B0B0B0' }}
                  />
                  <YAxis
                    stroke="#B0B0B0"
                    style={{ fontSize: '10px' }}
                    tick={{ fill: '#B0B0B0' }}
                    domain={[chartMin, chartMax]}
                    tickFormatter={(value) => `${value}%`}
                    width={35}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1E1E1E',
                      border: '1px solid #2A2A2A',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px'
                    }}
                    labelStyle={{ color: '#B0B0B0' }}
                    formatter={(value: number) => [`${value}%`, 'Yield']}
                  />
                  <Line
                    type="linear"
                    dataKey="yield"
                    stroke="#4CAF50"
                    strokeWidth={2}
                    dot={true}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-[#B0B0B0]">
            ${(filled / 1000000).toFixed(1)}M / ${(total / 1000000).toFixed(0)}M Filled
          </span>
          <span className="text-white">{Math.round(fillPercentage)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#2A2A2A]">
          <div
            className="h-full bg-[#4CAF50] transition-all"
            style={{ width: `${fillPercentage}%` }}
          />
        </div>
      </div>

      {/* View Vault Button */}
      {isSoldOut ? (
        <Button
          variant="outline"
          disabled
          className="w-full border-[#2A2A2A] text-[#B0B0B0] cursor-not-allowed"
        >
          Sold Out
        </Button>
      ) : (
        <Link href={`/vault/${vaultId}`} className="block">
          <Button
            variant="outline"
            className="w-full border-[#4CAF50] text-[#4CAF50] hover:bg-[#4CAF50] hover:text-white"
          >
            View Vault
          </Button>
        </Link>
      )}
    </div>
  )
}
