import { create } from 'zustand'

export interface AssetDetail {
  id: string
  name: string
  assetId: string
  assetType: string
  status: 'Active' | 'Pending' | 'Closed'
  riskScore: 'Low' | 'Medium' | 'High'
  auditStatus: string
  location: string
  currentApy: number
  monthlyChange: number
  yieldData: Array<{ month: string; nav: number }>
  description: string
  assetValue: number
  protection: number
  maturityDate: string
  occupancy?: number
  linkedVault?: {
    name: string
    description: string
    apy: number
    vaultId: string
    tvlPercentage: number
  }
  onChainAddress: string
  lastUpdate: string
}

export interface VaultDetail {
  id: string
  name: string
  subtitle: string
  description: string
  netApy: number
  totalValueLocked: number
  cap: number
  riskScore: string
  riskDescription: string
  grossYield: number
  hedgingCost: number
  netYield: number
  auditStatus: 'AUDITED' | 'PENDING'
  issuer: string
  ltvRatio: string
  maturityDate: string
  assetClass: string
  imageUrl: string
  location: string
  assets?: AssetDetail[]
}

interface VaultStore {
  selectedVault: VaultDetail | null
  setSelectedVault: (vault: VaultDetail | null) => void
  userBalance: number
  setUserBalance: (balance: number) => void
  depositAmount: number
  setDepositAmount: (amount: number) => void
  activeTab: 'deposit' | 'withdraw'
  setActiveTab: (tab: 'deposit' | 'withdraw') => void
}

export const useVaultStore = create<VaultStore>((set) => ({
  selectedVault: null,
  setSelectedVault: (vault) => set({ selectedVault: vault }),
  userBalance: 5420,
  setUserBalance: (balance) => set({ userBalance: balance }),
  depositAmount: 0,
  setDepositAmount: (amount) => set({ depositAmount: amount }),
  activeTab: 'deposit',
  setActiveTab: (tab) => set({ activeTab: tab }),
}))

interface FilterStore {
  searchQuery: string
  setSearchQuery: (query: string) => void
  assetType: string
  setAssetType: (type: string) => void
  yieldRange: [number, number]
  setYieldRange: (range: [number, number]) => void
  protectionLevel: string
  setProtectionLevel: (level: string) => void
  lockPeriod: string
  setLockPeriod: (period: string) => void
  resetFilters: () => void
}

export const useFilterStore = create<FilterStore>((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  assetType: 'all',
  setAssetType: (type) => set({ assetType: type }),
  yieldRange: [0, 20],
  setYieldRange: (range) => set({ yieldRange: range }),
  protectionLevel: 'all',
  setProtectionLevel: (level) => set({ protectionLevel: level }),
  lockPeriod: 'all',
  setLockPeriod: (period) => set({ lockPeriod: period }),
  resetFilters: () =>
    set({
      searchQuery: '',
      assetType: 'all',
      yieldRange: [0, 20],
      protectionLevel: 'all',
      lockPeriod: 'all',
    }),
}))
