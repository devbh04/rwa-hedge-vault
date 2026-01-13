'use client'

import { ArrowUpIcon } from '@heroicons/react/24/solid'

interface MarketIndex {
    name: string
    value: string
    change: number
}

const indices: MarketIndex[] = [
    { name: 'Treasury Yield 10 Years Index', value: '4.19', change: 0.38 },
    { name: 'S&P 500', value: '6,977.27', change: 0.16 },
    { name: 'Dow Jones Industrial Average', value: '49,590.20', change: 0.17 },
    { name: 'NASDAQ Composite', value: '23,733.90', change: 0.26 },
    { name: 'NYSE Composite', value: '22,145.30', change: 0.19 },
]

export default function MarketIndices() {
    return (
        <div className="mb-8 overflow-hidden">
            <div className="relative w-full">
                <div className="market-marquee flex w-max gap-6">
                    {[...indices, ...indices].map((index, i) => (
                        <div
                            key={`${index.name}-${i}`}
                            className="flex items-center gap-2 whitespace-nowrap"
                        >
                            <span className="text-sm text-[#B0B0B0]">
                                {index.name}:
                            </span>
                            <span className="text-sm font-semibold text-white">
                                {index.value}
                            </span>
                            <div className="flex items-center gap-1 text-sm text-[#4CAF50]">
                                <ArrowUpIcon className="h-4 w-4" />
                                <span>{index.change}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
