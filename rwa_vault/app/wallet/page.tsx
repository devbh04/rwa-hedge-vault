'use client'

import { usePrivy, useWallets } from '@privy-io/react-auth'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createPublicClient, http, formatEther, formatUnits, parseEther } from 'viem'
import { mainnet, sepolia, base, optimism } from 'viem/chains'
import {
    WalletIcon,
    ClipboardDocumentIcon,
    CheckIcon,
    ArrowRightIcon,
    ArrowDownTrayIcon,
    ClockIcon,
    CurrencyDollarIcon,
} from '@heroicons/react/24/outline'
import { ArrowUpIcon } from '@heroicons/react/24/solid'
import UnderlyingAsset from '@/components/vault/underlying-asset'
import { AssetDetail } from '@/lib/store'

interface WalletActivity {
    id: string
    type: 'deposit' | 'withdraw' | 'yield'
    vaultName: string
    amount: number
    timestamp: string
    status: 'completed' | 'pending'
}

interface InvestedVault {
    id: string
    name: string
    subtitle: string
    investedAmount: number
    yieldGenerated: number
    yieldToHedging: number
    netYield: number
    apy: number
    assets?: AssetDetail[]
    issuer?: string
    ltvRatio?: string
    maturityDate?: string
    assetClass?: string
    imageUrl?: string
    location?: string
}

// Helper function to get chain config
const getChainConfig = (chainId?: string | number) => {
    const id = typeof chainId === 'string' ? parseInt(chainId) : chainId
    switch (id) {
        case 1:
            return mainnet
        case 11155111:
            return sepolia
        case 8453:
            return base
        case 10:
            return optimism
        default:
            return mainnet
    }
}

// Helper function to format time ago
const formatTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp * 1000) / 1000)
    if (seconds < 60) return `${seconds} seconds ago`
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
    const days = Math.floor(hours / 24)
    if (days < 7) return `${days} ${days === 1 ? 'day' : 'days'} ago`
    const weeks = Math.floor(days / 7)
    if (weeks < 4) return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`
    const months = Math.floor(days / 30)
    return `${months} ${months === 1 ? 'month' : 'months'} ago`
}

const investedVaults: InvestedVault[] = [
    {
        id: 'prime-real-estate',
        name: 'Commercial Real Estate',
        subtitle: 'NY Plaza V1',
        investedAmount: 5000,
        yieldGenerated: 400,
        yieldToHedging: 100,
        netYield: 300,
        apy: 8.0,
        issuer: 'Hudson Yards Capital',
        ltvRatio: '65%',
        maturityDate: 'Dec 20, 2025',
        assetClass: 'Commercial Office (Class A)',
        imageUrl: 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM=',
        location: 'New York, NY',
        assets: [
            {
                id: 'asset-1',
                name: '155 Bishopsgate Commercial Office',
                assetId: 'RWA-8829-X',
                assetType: 'Commercial Real Estate',
                status: 'Active',
                riskScore: 'Low',
                auditStatus: 'Q3 2023',
                location: 'London, UK',
                currentApy: 12.5,
                monthlyChange: 2.1,
                yieldData: [
                    { month: 'JAN', nav: 10.2 },
                    { month: 'FEB', nav: 10.5 },
                    { month: 'MAR', nav: 10.8 },
                    { month: 'APR', nav: 11.2 },
                    { month: 'MAY', nav: 11.5 },
                    { month: 'JUN', nav: 11.9 },
                    { month: 'JUL', nav: 12.5 },
                ],
                description: '155 Bishopsgate is a prime commercial office building located in London\'s financial district.',
                assetValue: 145200000,
                protection: 100,
                maturityDate: 'Dec 2028',
                occupancy: 98.5,
                onChainAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976A23',
                lastUpdate: 'Last update: 2 hours ago',
            },
            {
                id: 'asset-2',
                name: 'One World Trade Center Office Space',
                assetId: 'RWA-7742-Y',
                assetType: 'Commercial Real Estate',
                status: 'Active',
                riskScore: 'Low',
                auditStatus: 'Q2 2024',
                location: 'New York, NY',
                currentApy: 9.8,
                monthlyChange: 1.5,
                yieldData: [
                    { month: 'JAN', nav: 8.5 },
                    { month: 'FEB', nav: 8.7 },
                    { month: 'MAR', nav: 9.0 },
                    { month: 'APR', nav: 9.2 },
                    { month: 'MAY', nav: 9.4 },
                    { month: 'JUN', nav: 9.6 },
                    { month: 'JUL', nav: 9.8 },
                ],
                description: 'Premium office space in One World Trade Center, Manhattan\'s tallest building.',
                assetValue: 220000000,
                protection: 95,
                maturityDate: 'Dec 2030',
                occupancy: 95.0,
                onChainAddress: '0x8A2B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2',
                lastUpdate: 'Last update: 5 hours ago',
            },
        ],
    },
    {
        id: 'corp-bond-yield',
        name: 'Corp Bond Yield',
        subtitle: 'Plus Series',
        investedAmount: 3000,
        yieldGenerated: 165,
        yieldToHedging: 45,
        netYield: 120,
        apy: 5.5,
        issuer: 'Fixed Income Partners',
        ltvRatio: '70%',
        maturityDate: 'Mar 15, 2026',
        assetClass: 'Corporate Bonds',
        imageUrl: 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM=',
        location: 'New York, NY',
        assets: [
            {
                id: 'asset-3',
                name: 'Apple Inc. Corporate Bonds',
                assetId: 'BOND-5521-A',
                assetType: 'Corporate Bonds',
                status: 'Active',
                riskScore: 'Low',
                auditStatus: 'Q1 2024',
                location: 'Cupertino, CA',
                currentApy: 5.8,
                monthlyChange: 0.3,
                yieldData: [
                    { month: 'JAN', nav: 5.2 },
                    { month: 'FEB', nav: 5.3 },
                    { month: 'MAR', nav: 5.4 },
                    { month: 'APR', nav: 5.5 },
                    { month: 'MAY', nav: 5.6 },
                    { month: 'JUN', nav: 5.7 },
                    { month: 'JUL', nav: 5.8 },
                ],
                description: 'Investment-grade corporate bonds issued by Apple Inc.',
                assetValue: 50000000,
                protection: 100,
                maturityDate: 'Mar 2026',
                onChainAddress: '0x9B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3',
                lastUpdate: 'Last update: 1 hour ago',
            },
            {
                id: 'asset-4',
                name: 'Microsoft Corporation Bonds',
                assetId: 'BOND-6632-B',
                assetType: 'Corporate Bonds',
                status: 'Active',
                riskScore: 'Low',
                auditStatus: 'Q1 2024',
                location: 'Redmond, WA',
                currentApy: 5.6,
                monthlyChange: 0.2,
                yieldData: [
                    { month: 'JAN', nav: 5.1 },
                    { month: 'FEB', nav: 5.2 },
                    { month: 'MAR', nav: 5.3 },
                    { month: 'APR', nav: 5.4 },
                    { month: 'MAY', nav: 5.5 },
                    { month: 'JUN', nav: 5.55 },
                    { month: 'JUL', nav: 5.6 },
                ],
                description: 'High-quality corporate bonds from Microsoft Corporation.',
                assetValue: 35000000,
                protection: 100,
                maturityDate: 'Jun 2027',
                onChainAddress: '0xAC4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4',
                lastUpdate: 'Last update: 3 hours ago',
            },
        ],
    },
    {
        id: 'invoice-alpha',
        name: 'Invoice Alpha',
        subtitle: 'High Yield',
        investedAmount: 2000,
        yieldGenerated: 248,
        yieldToHedging: 32,
        netYield: 216,
        apy: 12.4,
        issuer: 'Trade Finance Solutions',
        ltvRatio: '80%',
        maturityDate: 'Jun 30, 2025',
        assetClass: 'Invoice Factoring',
        imageUrl: 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM=',
        location: 'New York, NY',
        assets: [
            {
                id: 'asset-5',
                name: 'TechCorp Invoice Portfolio',
                assetId: 'INV-8841-C',
                assetType: 'Invoice Factoring',
                status: 'Active',
                riskScore: 'Medium',
                auditStatus: 'Q2 2024',
                location: 'San Francisco, CA',
                currentApy: 13.2,
                monthlyChange: 1.8,
                yieldData: [
                    { month: 'JAN', nav: 11.0 },
                    { month: 'FEB', nav: 11.5 },
                    { month: 'MAR', nav: 12.0 },
                    { month: 'APR', nav: 12.4 },
                    { month: 'MAY', nav: 12.7 },
                    { month: 'JUN', nav: 13.0 },
                    { month: 'JUL', nav: 13.2 },
                ],
                description: 'Diversified portfolio of trade receivables from technology companies.',
                assetValue: 12000000,
                protection: 85,
                maturityDate: 'Jun 2025',
                onChainAddress: '0xBD5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4X5',
                lastUpdate: 'Last update: 30 minutes ago',
            },
        ],
    },
]

export default function WalletPage() {
    const router = useRouter()
    const { ready, authenticated, user, signMessage, exportWallet } = usePrivy()
    const { wallets } = useWallets()

    const [signature, setSignature] = useState<string | undefined>()
    const [copiedAddress, setCopiedAddress] = useState(false)
    const [exportMessage, setExportMessage] = useState<string | undefined>()
    const [totalBalance, setTotalBalance] = useState(0)
    const [totalYieldGenerated, setTotalYieldGenerated] = useState(0)
    const [totalYieldToHedging, setTotalYieldToHedging] = useState(0)
    const [walletActivities, setWalletActivities] = useState<WalletActivity[]>([])
    const [loadingBalance, setLoadingBalance] = useState(true)
    const [loadingActivity, setLoadingActivity] = useState(true)

    const embeddedWallet = wallets.find((wallet) => wallet.walletClientType === 'privy')

    useEffect(() => {
        if (ready && !authenticated) {
            router.push('/')
        }
    }, [ready, authenticated, router])

    // Fetch balance and activity
    useEffect(() => {
        const fetchWalletData = async () => {
            if (!embeddedWallet?.address) return

            try {
                // Get chain config
                const chain = getChainConfig(embeddedWallet.chainId)

                // Create public client
                const publicClient = createPublicClient({
                    chain,
                    transport: http(),
                })

                // Fetch balance
                setLoadingBalance(true)
                const balance = await publicClient.getBalance({
                    address: embeddedWallet.address as `0x${string}`,
                })

                // Convert from wei to ether
                const balanceInEth = parseFloat(formatEther(balance))
                setTotalBalance(balanceInEth)

                // Calculate yield from invested vaults
                const totalYield = investedVaults.reduce((sum, vault) => sum + vault.yieldGenerated, 0)
                const totalHedging = investedVaults.reduce((sum, vault) => sum + vault.yieldToHedging, 0)
                setTotalYieldGenerated(totalYield)
                setTotalYieldToHedging(totalHedging)
                setLoadingBalance(false)

            } catch (error) {
                console.error('Error fetching wallet data:', error)
                setLoadingBalance(false)
                setLoadingActivity(false)
            }
        }

        if (embeddedWallet?.address && ready && authenticated) {
            fetchWalletData()
        }
    }, [embeddedWallet?.address, embeddedWallet?.chainId, ready, authenticated])

    const handleExportWallet = async () => {
        try {
            await exportWallet()
            setExportMessage('Wallet export initiated. Please check your wallet app.')
        } catch (e) {
            console.error('Export failed with error ', e)
            setExportMessage('Failed to export wallet. Please try again.')
        }
    }

    const copyAddress = () => {
        if (embeddedWallet?.address) {
            navigator.clipboard.writeText(embeddedWallet.address)
            setCopiedAddress(true)
            setTimeout(() => setCopiedAddress(false), 2000)
        }
    }

    const formatCurrency = (amount: number, isEth = false) => {
        if (isEth) {
            // Format ETH with appropriate decimals
            if (amount < 0.01) {
                return `${amount.toFixed(6)} ETH`
            }
            return `${amount.toFixed(4)} ETH`
        }
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount)
    }

    const formatAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`
    }

    if (!ready || !authenticated) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-[#B0B0B0]">Loading...</div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#121212] px-4 py-8 sm:px-6">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white sm:text-4xl">Your Wallet</h1>
                    <p className="mt-2 text-sm text-[#B0B0B0] sm:text-base">
                        Manage your wallet and track your investments
                    </p>
                </div>

                {/* Wallet Details & Balance Combined */}
                <div className="mb-6 rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-4 sm:p-6">
                    <div className="mb-6 flex flex-col gap-6 lg:flex-row">

                        {/* left Column - Balance */}
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                                <CurrencyDollarIcon className="h-5 w-5 text-[#4CAF50]" />
                                <h2 className="text-lg font-semibold text-white">Balance</h2>
                            </div>
                            <div className="flex gap-3">
                                <div className="rounded-md w-1/3 bg-[#121212] p-3">
                                    <p className="text-xs text-[#B0B0B0]">Total Balance</p>
                                    {loadingBalance ? (
                                        <p className="mt-1 text-xl font-bold text-[#B0B0B0]">Loading...</p>
                                    ) : (
                                        <p className="mt-1 text-xl font-bold text-white">
                                            {formatCurrency(totalBalance, true)}
                                        </p>
                                    )}
                                </div>
                                <div className="rounded-md w-1/3 bg-[#121212] p-3">
                                    <p className="text-xs text-[#B0B0B0]">Yield Generated</p>
                                    {loadingBalance ? (
                                        <p className="mt-1 text-xl font-bold text-[#B0B0B0]">Loading...</p>
                                    ) : (
                                        <p className="mt-1 text-xl font-bold text-[#4CAF50]">
                                            {formatCurrency(totalYieldGenerated)}
                                        </p>
                                    )}
                                </div>
                                <div className="rounded-md w-1/3 bg-[#121212] p-3">
                                    <p className="text-xs text-[#B0B0B0]">Yield to Hedging</p>
                                    {loadingBalance ? (
                                        <p className="mt-1 text-xl font-bold text-[#B0B0B0]">Loading...</p>
                                    ) : (
                                        <p className="mt-1 text-xl font-bold text-[#B0B0B0]">
                                            {formatCurrency(totalYieldToHedging)}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                                                {/* right Column - Wallet Details */}
                        <div className="">
                            <div className="flex items-center gap-3 mb-4">
                                <WalletIcon className="h-5 w-5 text-[#4CAF50]" />
                                <h2 className="text-lg font-semibold text-white">Wallet Details</h2>
                            </div>

                            {embeddedWallet ? (
                                <div className="flex gap-3">
                                    <div className="rounded-md bg-[#121212] p-3">
                                        <p className="mb-2 text-xs text-[#B0B0B0]">Address</p>
                                        <code className="block break-all text-xs text-white sm:text-sm">
                                            {embeddedWallet.address}
                                        </code>
                                    </div>
                                    {/* Action Buttons in Grid */}
                                    <div className="grid gap-2">
                                        <button
                                            onClick={copyAddress}
                                            className="flex px-3 items-center justify-center gap-2 rounded-md bg-[#4CAF50] py-1 text-sm font-semibold text-white transition-colors hover:bg-[#45A049]"
                                        >
                                            {copiedAddress ? (
                                                <>
                                                    <CheckIcon className="h-3 w-3" />
                                                </>
                                            ) : (
                                                <>
                                                    <ClipboardDocumentIcon className="h-3 w-3" />
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={handleExportWallet}
                                            className="flex px-3 items-center justify-center gap-2 rounded-md border border-[#4CAF50] py-1 text-sm font-semibold text-[#4CAF50] transition-colors hover:bg-[#4CAF50] hover:text-white"
                                        >
                                            <ArrowDownTrayIcon className="h-3 w-3" />
                                        </button>
                                    </div>

                                </div>
                            ) : (
                                <p className="text-sm text-[#B0B0B0]">No embedded wallet found</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Vaults Invested Section */}
                <div className="p-4 sm:p-6">
                    <div className="mb-4 flex items-center gap-3">
                        <WalletIcon className="h-6 w-6 text-[#4CAF50]" />
                        <h2 className="text-xl font-semibold text-white">Vaults Invested</h2>
                    </div>
                    <div className="space-y-6">
                        {investedVaults.map((vault) => (
                            <div key={vault.id} className="rounded-lg border border-[#2A2A2A] bg-[#121212]">
                                {/* Vault Header with Investment Stats */}
                                <Link
                                    href={`/vault/${vault.id}`}
                                    className="block p-4 transition-colors hover:bg-[#1A1A1A] rounded-t-lg"
                                >
                                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-semibold text-white">
                                                {vault.name} - {vault.subtitle}
                                            </h3>
                                            <span className="rounded-full bg-[#4CAF50]/20 px-2 py-1 text-xs font-medium text-[#4CAF50]">
                                                {vault.apy}% APY
                                            </span>
                                        </div>
                                        <ArrowRightIcon className="h-5 w-5 shrink-0 text-[#B0B0B0]" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                                        <div>
                                            <p className="text-xs text-[#B0B0B0]">Invested</p>
                                            <p className="mt-1 font-semibold text-white">
                                                {formatCurrency(vault.investedAmount)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-[#B0B0B0]">Yield Generated</p>
                                            <p className="mt-1 font-semibold text-[#4CAF50]">
                                                {formatCurrency(vault.yieldGenerated)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-[#B0B0B0]">Yield to Hedging</p>
                                            <p className="mt-1 font-semibold text-[#B0B0B0]">
                                                {formatCurrency(vault.yieldToHedging)}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-[#B0B0B0]">Net Yield</p>
                                            <p className="mt-1 font-semibold text-[#4CAF50]">
                                                {formatCurrency(vault.netYield)}
                                            </p>
                                        </div>
                                    </div>
                                </Link>

                                {/* Assets List */}
                                {vault.assets && vault.assets.length > 0 && (
                                    <div className="border-t border-[#2A2A2A]">
                                        <div className="p-4">
                                            <h4 className="mb-3 text-sm font-semibold text-[#B0B0B0]">
                                                Underlying Assets
                                            </h4>
                                            <div className="space-y-0">
                                                {vault.assets.map((asset) => (
                                                    <UnderlyingAsset
                                                        key={asset.id}
                                                        imageUrl={vault.imageUrl}
                                                        location={asset.location}
                                                        issuer={vault.issuer || 'Unknown'}
                                                        ltvRatio={vault.ltvRatio || 'N/A'}
                                                        maturityDate={asset.maturityDate}
                                                        assetClass={asset.assetType}
                                                        asset={asset}
                                                        assetId={asset.id}
                                                        mode="list"
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
