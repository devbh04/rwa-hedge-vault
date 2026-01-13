'use client'

import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { AssetDetail } from '@/lib/store'

interface AssetYieldPerformanceProps {
  asset: AssetDetail
}

const timeframes = ['1M', '3M', '6M', '1Y', 'ALL']

export default function AssetYieldPerformance({ asset }: AssetYieldPerformanceProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6M')

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Historical Yield Performance
          </h3>
          <p className="mt-1 text-sm text-[#B0B0B0]">
            Net Asset Value (NAV) growth over time
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">
              +{asset.currentApy}% APY
            </div>
            <div className="text-sm text-[#4CAF50]">
              +{asset.monthlyChange}% this month
            </div>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="mb-4 flex gap-2">
        {timeframes.map((timeframe) => (
          <button
            key={timeframe}
            onClick={() => setSelectedTimeframe(timeframe)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              selectedTimeframe === timeframe
                ? 'bg-[#4CAF50] text-white'
                : 'bg-[#2A2A2A] text-[#B0B0B0] hover:bg-[#333333]'
            }`}
          >
            {timeframe}
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300} className="-ml-4">
        <LineChart data={asset.yieldData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
          <XAxis
            dataKey="month"
            stroke="#B0B0B0"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#B0B0B0"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E1E1E',
              border: '1px solid #2A2A2A',
              borderRadius: '8px',
              color: '#FFFFFF',
            }}
            labelStyle={{ color: '#B0B0B0' }}
            formatter={(value: number) => [`${value}%`, 'NAV']}
          />
          <Line
            type="monotone"
            dataKey="nav"
            stroke="#4CAF50"
            strokeWidth={2}
            dot={{ fill: '#4CAF50', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
