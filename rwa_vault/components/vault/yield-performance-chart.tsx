'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', yield: 7.5 },
  { month: 'Feb', yield: 7.8 },
  { month: 'Mar', yield: 8.0 },
  { month: 'Apr', yield: 8.1 },
  { month: 'May', yield: 8.0 },
]

export default function YieldPerformanceChart() {
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Yield Performance</h3>
        <span className="text-sm text-[#B0B0B0]">30 Days</span>
      </div>
      <ResponsiveContainer width="100%" height={250} className="-ml-4">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2A" />
          <XAxis
            dataKey="month"
            stroke="#B0B0B0"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#B0B0B0"
            style={{ fontSize: '12px' }}
            domain={[7, 8.5]}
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
            formatter={(value: number) => [`${value}%`, 'Yield']}
          />
          <Line
            type="monotone"
            dataKey="yield"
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
