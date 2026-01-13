'use client'

import { ArrowUpIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'

interface Asset {
    id: string
    ticker: string
    name: string
    price: string
    logoUrl?: string
    change?: number // For Top Gainers
    volume?: string // For Trending
    type?: string // For Newly Added
}

interface AssetsCarouselProps {
    title: string
    assets: Asset[]
    type: 'gainers' | 'trending' | 'new'
}

function AssetItem({ asset, type }: { asset: Asset; type: string }) {
    return (
        <div className="flex items-center justify-between border-b border-[#2A2A2A] bg-transparent p-4 transition-all hover:border-[#4CAF50]/50">
            <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Logo or Fallback */}
                <div className="flex-shrink-0">
                    {asset.logoUrl ? (
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#2A2A2A]">
                            <Image
                                src={asset.logoUrl}
                                alt={asset.name}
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
                      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-[#4CAF50]">
                        <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                    `
                                    }
                                }}
                            />
                        </div>
                    ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4CAF50]">
                            <CurrencyDollarIcon className="h-6 w-6 text-white" />
                        </div>
                    )}
                </div>

                {/* Ticker and Name */}
                <div className="min-w-0 flex-1">
                    <div className="text-base font-semibold text-white">{asset.ticker}</div>
                    <div className="truncate text-sm text-[#B0B0B0]">{asset.name}</div>
                </div>
            </div>

            {/* Price and Additional Info */}
            <div className="ml-4 text-right shrink-0">
                <div className="text-base font-semibold text-white">{asset.price}</div>
                {type === 'gainers' && asset.change !== undefined && (
                    <div className="flex items-center justify-end gap-1 text-sm text-[#4CAF50]">
                        <ArrowUpIcon className="h-3 w-3" />
                        <span>{asset.change}%</span>
                    </div>
                )}
                {type === 'trending' && asset.volume && (
                    <div className="text-sm text-[#B0B0B0]">{asset.volume}</div>
                )}
                {type === 'new' && asset.type && (
                    <div className="text-sm text-[#B0B0B0]">{asset.type}</div>
                )}
            </div>
        </div>
    )
}

function AssetsSection({ title, assets, type }: AssetsCarouselProps) {
    // Show first 3 assets (no auto-slide)
    const displayedAssets = assets

    return (
        <div className="rounded-lg bg-black p-6 h-full">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <span className="text-sm text-[#B0B0B0]">24H</span>
            </div>

            {/* Assets List */}
            <style jsx global>{`
                .hide-scrollbar {
                    -ms-overflow-style: none; /* IE & Edge */
                    scrollbar-width: none; /* Firefox */
                }

                .hide-scrollbar::-webkit-scrollbar {
                    display: none; /* Chrome, Safari, Opera */
                }
                `}
            </style>
            <div className="space-y-3 h-[250px] overflow-y-auto hide-scrollbar">
                {displayedAssets.map((asset) => (
                    <AssetItem key={asset.id} asset={asset} type={type} />
                ))}
            </div>
        </div>
    )
}

export default function AssetsCarousel() {
    // Top Gainers Assets
    const topGainers: Asset[] = [
        {
            id: 'gainer-1',
            ticker: 'RIOTon',
            name: 'Riot Platforms',
            price: '$16.57',
            change: 8.33,
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Frioton_160x160.png&w=96&q=75',
        },
        {
            id: 'gainer-2',
            ticker: 'IRENon',
            name: 'IREN',
            price: '$51.14',
            change: 7.49,
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Firenon_160x160.png&w=96&q=100',
        },
        {
            id: 'gainer-3',
            ticker: 'MPon',
            name: 'MP Materials',
            price: '$67.41',
            change: 6.68,
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fmpon_160x160.png&w=96&q=75',
        },
        {
            id: 'gainer-4',
            ticker: 'TSLAon',
            name: 'Tesla Inc',
            price: '$248.50',
            change: 5.92,
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Ftslaon_160x160.png&w=96&q=75',
        },
        {
            id: 'gainer-5',
            ticker: 'MARAon',
            name: 'Marathon Digital',
            price: '$23.45',
            change: 5.45,
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fmaraon_160x160.png&w=96&q=75',
        },
        {
            id: 'gainer-6',
            ticker: 'COINon',
            name: 'Coinbase Global',
            price: '$145.20',
            change: 4.88,
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fcoinbaseon_160x160.png&w=96&q=75',
        },
    ]

    // Trending Assets
    const trending: Asset[] = [
        {
            id: 'trending-1',
            ticker: 'NVDAon',
            name: 'NVIDIA',
            price: '$184.99',
            volume: '$137,689,624',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fnvdaon_160x160.png&w=96&q=75',
        },
        {
            id: 'trending-2',
            ticker: 'ONDSon',
            name: 'Ondas Holdings',
            price: '$13.42',
            volume: '$121,242,357',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fondson_160x160.png&w=96&q=75',
        },
        {
            id: 'trending-3',
            ticker: 'SLVon',
            name: 'iShares Silver Trust',
            price: '$77.55',
            volume: '$104,862,106',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fslvon_160x160.png&w=96&q=75',
        },
        {
            id: 'trending-4',
            ticker: 'AAPLon',
            name: 'Apple Inc',
            price: '$198.75',
            volume: '$98,543,210',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Faaplon_160x160.png&w=96&q=75',
        },
        {
            id: 'trending-5',
            ticker: 'MSFTon',
            name: 'Microsoft Corporation',
            price: '$425.30',
            volume: '$87,234,567',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fmsfton_160x160.png&w=96&q=75',
        },
        {
            id: 'trending-6',
            ticker: 'GOOGLon',
            name: 'Alphabet Inc',
            price: '$156.80',
            volume: '$76,123,456',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fgooglon_160x160.png&w=96&q=75',
        },
    ]

    // Newly Added Assets
    const newlyAdded: Asset[] = [
        {
            id: 'new-1',
            ticker: 'COFon',
            name: 'Capital One',
            price: '$233.86',
            type: 'Equities Stock',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fcofon_160x160.png&w=96&q=75',
        },
        {
            id: 'new-2',
            ticker: 'ANETon',
            name: 'Arista Networks',
            price: '$123.20',
            type: 'Equities Stock',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Faneton_160x160.png&w=96&q=75',
        },
        {
            id: 'new-3',
            ticker: 'AMGNon',
            name: 'Amgen',
            price: '$326.11',
            type: 'Equities Stock',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Famgnon_160x160.png&w=96&q=75',
        },
        {
            id: 'new-4',
            ticker: 'JPMon',
            name: 'JPMorgan Chase',
            price: '$198.45',
            type: 'Equities Stock',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fjpmon_160x160.png&w=96&q=75',
        },
        {
            id: 'new-5',
            ticker: 'VZon',
            name: 'Verizon Communications',
            price: '$42.30',
            type: 'Equities Stock',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fvzon_160x160.png&w=96&q=75',
        },
        {
            id: 'new-6',
            ticker: 'DISon',
            name: 'Walt Disney Company',
            price: '$112.75',
            type: 'Equities Stock',
            logoUrl: 'https://app.ondo.finance/_next/image?url=https%3A%2F%2Fcdn.ondo.finance%2Ftokens%2Flogos%2Fdison_160x160.png&w=96&q=75',
        },
    ]

    return (
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-3 bg-black rounded-lg">
            <AssetsSection title="Top Gainers" assets={topGainers} type="gainers" />
            <AssetsSection title="Trending" assets={trending} type="trending" />
            <AssetsSection title="Newly Added" assets={newlyAdded} type="new" />
        </div>
    )
}
