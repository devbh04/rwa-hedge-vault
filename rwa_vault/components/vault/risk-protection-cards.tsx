'use client'

import { CheckCircleIcon, ClockIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/solid'

const protections = [
  {
    icon: <CheckCircleIcon className="h-6 w-6 text-[#4CAF50]" />,
    title: 'Price Drop Protection',
    description: 'Protected against >10% NAV decline via Put Options on SPY/XLRE.',
    status: 'Active Coverage',
    statusColor: 'text-[#4CAF50]'
  },
  {
    icon: <ClockIcon className="h-6 w-6 text-[#4CAF50]" />,
    title: 'Payment Delays',
    description: 'Liquidity buffer ensures yield payments even if underlying rent is late.',
    status: '3 Mo. Buffer',
    statusColor: 'text-[#4CAF50]'
  },
  {
    icon: <WrenchScrewdriverIcon className="h-6 w-6 text-[#4CAF50]" />,
    title: 'Default Recovery',
    description: 'Legal claim on underlying Class A collateral in case of total default.',
    status: '1st Lien Position',
    statusColor: 'text-[#4CAF50]'
  }
]

export default function RiskProtectionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {protections.map((protection, index) => (
        <div
          key={index}
          className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6"
        >
          <div className="mb-4">{protection.icon}</div>
          <h4 className="mb-2 text-lg font-semibold text-white">{protection.title}</h4>
          <p className="mb-4 text-sm text-[#B0B0B0]">{protection.description}</p>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#4CAF50]"></div>
            <span className={`text-sm font-medium ${protection.statusColor}`}>
              {protection.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
