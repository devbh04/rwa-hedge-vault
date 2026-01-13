'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { time: '0', protected: 100, unprotected: 100 },
  { time: '1', protected: 100, unprotected: 95 },
  { time: '2', protected: 100, unprotected: 85 },
  { time: '3', protected: 100, unprotected: 70 },
  { time: '4', protected: 100, unprotected: 70 },
  { time: '5', protected: 100, unprotected: 72 },
]

export default function DownsideProtectionChart() {
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Downside Protection</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#4CAF50]"></div>
            <span className="text-xs text-[#B0B0B0]">Protected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-[#B0B0B0]"></div>
            <span className="text-xs text-[#B0B0B0]">Unprotected</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250} className="-ml-4">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
          <XAxis
            dataKey="time"
            stroke="#B0B0B0"
            style={{ fontSize: '12px' }}
            label={{ value: 'Time', position: 'insideBottom', offset: -5, style: { fill: '#B0B0B0' } }}
          />
          <YAxis
            stroke="#B0B0B0"
            style={{ fontSize: '12px' }}
            domain={[0, 110]}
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
            formatter={(value: number) => [`${value}%`, 'Portfolio Value']}
          />
          <Line
            type="monotone"
            dataKey="protected"
            stroke="#4CAF50"
            strokeWidth={2}
            dot={false}
            name="Protected"
          />
          <Line
            type="monotone"
            dataKey="unprotected"
            stroke="#B0B0B0"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            name="Unprotected"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
