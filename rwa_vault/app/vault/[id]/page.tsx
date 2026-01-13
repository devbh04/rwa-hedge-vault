'use client'

import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { CheckIcon } from '@heroicons/react/24/solid'
import { useVaultStore } from '@/lib/store'
import KeyMetrics from '@/components/vault/key-metrics'
import YieldBreakdown from '@/components/vault/yield-breakdown'
import DepositWithdraw from '@/components/vault/deposit-withdraw'
import YieldPerformanceChart from '@/components/vault/yield-performance-chart'
import DownsideProtectionChart from '@/components/vault/downside-protection-chart'
import RiskProtectionCards from '@/components/vault/risk-protection-cards'
import UnderlyingAsset from '@/components/vault/underlying-asset'
import { AssetDetail } from '@/lib/store'

// Dummy vault data - in a real app, this would come from an API
const vaultData: Record<string, any> = {
  'prime-real-estate': {
    id: 'prime-real-estate',
    name: 'Commercial Real Estate',
    subtitle: 'NY Plaza V1',
    description: 'Fractionalized debt position backed by Class A office space in Manhattan. This vault generates yield through real-world asset lending while employing active hedging strategies to protect principal capital.',
    netApy: 8.0,
    totalValueLocked: 12500000,
    cap: 20000000,
    riskScore: 'A+',
    riskDescription: 'Low volatility asset class',
    grossYield: 10.0,
    hedgingCost: 2.0,
    netYield: 8.0,
    auditStatus: 'AUDITED' as const,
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
        status: 'Active' as const,
        riskScore: 'Low' as const,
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
        description: '155 Bishopsgate is a prime commercial office building located in London\'s financial district. This Class A asset features 18 floors with 98% occupancy, leased primarily to financial and technology firms. The building underwent a £20M refurbishment in 2022, achieving BREEAM Excellent certification. Long-term leases with an 8.5-year Weighted Average Lease Expiry (WALE) provide stable cash flows.',
        assetValue: 145200000,
        protection: 100,
        maturityDate: 'Dec 2028',
        occupancy: 98.5,
        linkedVault: {
          name: 'High-Yield London Property',
          description: 'This asset currently backs 15% of the TVL in this vault.',
          apy: 8.2,
          vaultId: 'prime-real-estate',
          tvlPercentage: 15,
        },
        onChainAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976A23',
        lastUpdate: 'Last update: 2 hours ago',
      },
      {
        id: 'asset-2',
        name: 'One World Trade Center Office Space',
        assetId: 'RWA-7742-Y',
        assetType: 'Commercial Real Estate',
        status: 'Active' as const,
        riskScore: 'Low' as const,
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
        description: 'Premium office space in One World Trade Center, Manhattan\'s tallest building. This iconic Class A property offers exceptional views and modern amenities, with 95% occupancy from Fortune 500 tenants. The asset benefits from long-term leases averaging 10 years.',
        assetValue: 220000000,
        protection: 95,
        maturityDate: 'Dec 2030',
        occupancy: 95.0,
        linkedVault: {
          name: 'Commercial Real Estate',
          description: 'This asset currently backs 22% of the TVL in this vault.',
          apy: 8.0,
          vaultId: 'prime-real-estate',
          tvlPercentage: 22,
        },
        onChainAddress: '0x8A2B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2',
        lastUpdate: 'Last update: 5 hours ago',
      },
    ],
  },
  'corp-bond-yield': {
    id: 'corp-bond-yield',
    name: 'Corp Bond Yield',
    subtitle: 'Plus Series',
    description: 'Corporate bond portfolio with diversified exposure to investment-grade companies. Active hedging protects against interest rate fluctuations.',
    netApy: 5.5,
    totalValueLocked: 4500000,
    cap: 10000000,
    riskScore: 'A',
    riskDescription: 'Stable income stream',
    grossYield: 7.0,
    hedgingCost: 1.5,
    netYield: 5.5,
    auditStatus: 'AUDITED' as const,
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
        status: 'Active' as const,
        riskScore: 'Low' as const,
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
        description: 'Investment-grade corporate bonds issued by Apple Inc., rated AAA by major credit agencies. These bonds provide stable income with minimal default risk, backed by Apple\'s strong balance sheet and consistent cash flow generation.',
        assetValue: 50000000,
        protection: 100,
        maturityDate: 'Mar 2026',
        linkedVault: {
          name: 'Corp Bond Yield',
          description: 'This asset currently backs 11% of the TVL in this vault.',
          apy: 5.5,
          vaultId: 'corp-bond-yield',
          tvlPercentage: 11,
        },
        onChainAddress: '0x9B3C4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3',
        lastUpdate: 'Last update: 1 hour ago',
      },
      {
        id: 'asset-4',
        name: 'Microsoft Corporation Bonds',
        assetId: 'BOND-6632-B',
        assetType: 'Corporate Bonds',
        status: 'Active' as const,
        riskScore: 'Low' as const,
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
        description: 'High-quality corporate bonds from Microsoft Corporation, offering stable returns with excellent credit quality. These bonds are part of a diversified portfolio of technology sector debt instruments.',
        assetValue: 35000000,
        protection: 100,
        maturityDate: 'Jun 2027',
        linkedVault: {
          name: 'Corp Bond Yield',
          description: 'This asset currently backs 8% of the TVL in this vault.',
          apy: 5.5,
          vaultId: 'corp-bond-yield',
          tvlPercentage: 8,
        },
        onChainAddress: '0xAC4D5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4',
        lastUpdate: 'Last update: 3 hours ago',
      },
    ],
  },
  'invoice-alpha': {
    id: 'invoice-alpha',
    name: 'Invoice Alpha',
    subtitle: 'High Yield',
    description: 'Trade finance vault focusing on invoice factoring with recourse protection. High yield potential with active credit monitoring.',
    netApy: 12.4,
    totalValueLocked: 2800000,
    cap: 3000000,
    riskScore: 'B+',
    riskDescription: 'Higher yield, managed risk',
    grossYield: 14.0,
    hedgingCost: 1.6,
    netYield: 12.4,
    auditStatus: 'AUDITED' as const,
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
        status: 'Active' as const,
        riskScore: 'Medium' as const,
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
        description: 'Diversified portfolio of trade receivables from technology companies. The portfolio includes invoices from mid-market tech firms with strong payment histories. Active credit monitoring and recourse protection mitigate default risk.',
        assetValue: 12000000,
        protection: 85,
        maturityDate: 'Jun 2025',
        linkedVault: {
          name: 'Invoice Alpha',
          description: 'This asset currently backs 43% of the TVL in this vault.',
          apy: 12.4,
          vaultId: 'invoice-alpha',
          tvlPercentage: 43,
        },
        onChainAddress: '0xBD5E6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4X5',
        lastUpdate: 'Last update: 30 minutes ago',
      },
    ],
  },
  'diversified-pool': {
    id: 'diversified-pool',
    name: 'Diversified Pool',
    subtitle: 'Balanced',
    description: 'Multi-asset vault combining real estate, bonds, and trade finance for balanced risk-return profile.',
    netApy: 7.1,
    totalValueLocked: 200000,
    cap: 4000000,
    riskScore: 'A-',
    riskDescription: 'Diversified exposure',
    grossYield: 9.0,
    hedgingCost: 1.9,
    netYield: 7.1,
    auditStatus: 'AUDITED' as const,
    issuer: 'Diversified Asset Management',
    ltvRatio: '60%',
    maturityDate: 'Sep 10, 2025',
    assetClass: 'Mixed Portfolio',
    imageUrl: 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM=',
    location: 'New York, NY',
    assets: [
      {
        id: 'asset-6',
        name: 'Mixed Asset Portfolio Alpha',
        assetId: 'MIX-9923-D',
        assetType: 'Mixed Portfolio',
        status: 'Active' as const,
        riskScore: 'Medium' as const,
        auditStatus: 'Q1 2024',
        location: 'Multiple',
        currentApy: 7.5,
        monthlyChange: 0.5,
        yieldData: [
          { month: 'JAN', nav: 6.8 },
          { month: 'FEB', nav: 7.0 },
          { month: 'MAR', nav: 7.1 },
          { month: 'APR', nav: 7.2 },
          { month: 'MAY', nav: 7.3 },
          { month: 'JUN', nav: 7.4 },
          { month: 'JUL', nav: 7.5 },
        ],
        description: 'A balanced portfolio combining real estate debt, corporate bonds, and trade finance instruments. This diversified approach provides stable returns while reducing overall portfolio risk through asset class diversification.',
        assetValue: 15000000,
        protection: 90,
        maturityDate: 'Sep 2025',
        linkedVault: {
          name: 'Diversified Pool',
          description: 'This asset currently backs 75% of the TVL in this vault.',
          apy: 7.1,
          vaultId: 'diversified-pool',
          tvlPercentage: 75,
        },
        onChainAddress: '0xCE6F7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4X5Y6',
        lastUpdate: 'Last update: 4 hours ago',
      },
    ],
  },
  'emerging-infra': {
    id: 'emerging-infra',
    name: 'Emerging Infra',
    subtitle: 'Opportunity',
    description: 'Infrastructure development projects in emerging markets. Higher risk with potential for significant returns.',
    netApy: 15.8,
    totalValueLocked: 2000000,
    cap: 2000000,
    riskScore: 'B',
    riskDescription: 'Higher risk, high return',
    grossYield: 18.0,
    hedgingCost: 2.2,
    netYield: 15.8,
    auditStatus: 'AUDITED' as const,
    issuer: 'Infrastructure Ventures',
    ltvRatio: '75%',
    maturityDate: 'Dec 31, 2026',
    assetClass: 'Infrastructure',
    imageUrl: 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM=',
    location: 'New York, NY',
    assets: [
      {
        id: 'asset-7',
        name: 'Southeast Asia Solar Farm',
        assetId: 'INF-7731-E',
        assetType: 'Infrastructure',
        status: 'Active' as const,
        riskScore: 'High' as const,
        auditStatus: 'Q3 2023',
        location: 'Singapore',
        currentApy: 16.5,
        monthlyChange: 2.5,
        yieldData: [
          { month: 'JAN', nav: 13.5 },
          { month: 'FEB', nav: 14.0 },
          { month: 'MAR', nav: 14.5 },
          { month: 'APR', nav: 15.0 },
          { month: 'MAY', nav: 15.5 },
          { month: 'JUN', nav: 16.0 },
          { month: 'JUL', nav: 16.5 },
        ],
        description: 'Large-scale solar energy infrastructure project in Southeast Asia. This renewable energy asset generates revenue through power purchase agreements with local utilities. The project benefits from government incentives and long-term contracts.',
        assetValue: 85000000,
        protection: 70,
        maturityDate: 'Dec 2026',
        linkedVault: {
          name: 'Emerging Infra',
          description: 'This asset currently backs 43% of the TVL in this vault.',
          apy: 15.8,
          vaultId: 'emerging-infra',
          tvlPercentage: 43,
        },
        onChainAddress: '0xDF7G8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4X5Y6Z7',
        lastUpdate: 'Last update: 6 hours ago',
      },
    ],
  },
  'treasury-bill': {
    id: 'treasury-bill',
    name: 'Treasury Bill',
    subtitle: 'Gov Backed',
    description: 'Government-backed treasury securities with maximum protection and instant liquidity.',
    netApy: 4.8,
    totalValueLocked: 10000000,
    cap: 50000000,
    riskScore: 'AAA',
    riskDescription: 'Maximum security',
    grossYield: 5.0,
    hedgingCost: 0.2,
    netYield: 4.8,
    auditStatus: 'AUDITED' as const,
    issuer: 'US Treasury',
    ltvRatio: '100%',
    maturityDate: 'N/A',
    assetClass: 'Government Securities',
    imageUrl: 'https://media.istockphoto.com/id/1406960186/photo/the-skyline-of-new-york-city-united-states.jpg?s=612x612&w=0&k=20&c=yZJXNdzq3d5bKgvVzPBahBujpbVUXFyjyl9FN9L7esM=',
    location: 'New York, NY',
    assets: [
      {
        id: 'asset-8',
        name: 'US Treasury 10-Year Note',
        assetId: 'TRE-4412-F',
        assetType: 'Government Securities',
        status: 'Active' as const,
        riskScore: 'Low' as const,
        auditStatus: 'Q2 2024',
        location: 'Washington, DC',
        currentApy: 4.9,
        monthlyChange: 0.1,
        yieldData: [
          { month: 'JAN', nav: 4.6 },
          { month: 'FEB', nav: 4.7 },
          { month: 'MAR', nav: 4.75 },
          { month: 'APR', nav: 4.8 },
          { month: 'MAY', nav: 4.85 },
          { month: 'JUN', nav: 4.88 },
          { month: 'JUL', nav: 4.9 },
        ],
        description: 'US Treasury 10-year notes backed by the full faith and credit of the United States government. These securities offer maximum safety with guaranteed principal and interest payments. Ideal for conservative investors seeking capital preservation.',
        assetValue: 500000000,
        protection: 100,
        maturityDate: 'N/A',
        linkedVault: {
          name: 'Treasury Bill',
          description: 'This asset currently backs 50% of the TVL in this vault.',
          apy: 4.8,
          vaultId: 'treasury-bill',
          tvlPercentage: 50,
        },
        onChainAddress: '0xEF8H9I0J1K2L3M4N5O6P7Q8R9S0T1U2V3W4X5Y6Z7A8',
        lastUpdate: 'Last update: 1 hour ago',
      },
    ],
  },
}

export default function VaultDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { setSelectedVault } = useVaultStore()
  const vaultId = params.id as string
  const vault = vaultData[vaultId]

  useEffect(() => {
    if (vault) {
      setSelectedVault(vault)
    } else {
      router.push('/')
    }
  }, [vault, setSelectedVault, router])

  if (!vault) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#121212] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-[#B0B0B0]">
          <Link href="/" className="hover:text-white">
            Vaults
          </Link>
          <span>/</span>
          <span className="text-white">{vault.name} - {vault.subtitle}</span>
        </div>

        {/* Main Content Grid */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column - Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h1 className="text-3xl font-bold text-white md:text-4xl">
                    {vault.name} - {vault.subtitle}
                  </h1>
                  {vault.auditStatus === 'AUDITED' && (
                    <span className="flex items-center gap-1 rounded-full bg-[#4CAF50] px-3 py-1 text-xs font-medium text-white">
                      <CheckIcon className="h-3 w-3" />
                      <span className='hidden md:visible'>{vault.auditStatus}</span>
                    </span>
                  )}
                </div>
                <p className="text-lg text-[#B0B0B0]">{vault.description}</p>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="mb-6">
              <KeyMetrics
                netApy={vault.netApy}
                totalValueLocked={vault.totalValueLocked}
                cap={vault.cap}
                riskScore={vault.riskScore}
                riskDescription={vault.riskDescription}
              />
            </div>

            {/* Yield Breakdown */}
            <div className="mb-6">
              <YieldBreakdown
                grossYield={vault.grossYield}
                hedgingCost={vault.hedgingCost}
                netYield={vault.netYield}
              />
            </div>
            <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <YieldPerformanceChart />
              <DownsideProtectionChart />
            </div>


            {/* Underlying Assets */}
            <div className="mb-6">
              {(!vault.assets || vault.assets.length === 0) ? (
                /* Single asset display */
                <UnderlyingAsset
                  imageUrl={vault.imageUrl}
                  location={vault.location}
                  issuer={vault.issuer}
                  ltvRatio={vault.ltvRatio}
                  maturityDate={vault.maturityDate}
                  assetClass={vault.assetClass}
                  mode="single"
                />
              ) : (
                /* List of assets */
                <div className="">
                  <h3 className="mb-6 text-lg font-semibold text-white">
                    Underlying Assets
                  </h3>
                  <div className="space-y-4">
                    {vault.assets.map((asset: AssetDetail) => (
                      <UnderlyingAsset
                        key={asset.id}
                        imageUrl={vault.imageUrl}
                        location={asset.location}
                        issuer={vault.issuer}
                        ltvRatio={vault.ltvRatio}
                        maturityDate={asset.maturityDate}
                        assetClass={asset.assetType}
                        asset={asset}
                        assetId={asset.id}
                        mode="list"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Deposit/Withdraw */}
          <div className='relative'>
            <DepositWithdraw />
          </div>
        </div>
      </div>
    </div>
  )
}
