'use client'

import Link from 'next/link'
import { ArrowRightIcon, LinkIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AssetDetail } from '@/lib/store'

interface LinkedVaultProps {
  asset: AssetDetail
}

export default function LinkedVault({ asset }: LinkedVaultProps) {
  if (!asset.linkedVault) return null

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      <div className="mb-4 flex items-center gap-2">
        <LinkIcon className="h-4 w-4 text-[#4CAF50]" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#4CAF50]">
          Linked Vault
        </h3>
      </div>
      <div className="mb-2">
        <h4 className="mb-2 text-xl font-semibold text-white">
          {asset.linkedVault.name}
        </h4>
        <p className="mb-4 text-sm text-[#B0B0B0]">
          {asset.linkedVault.description}
        </p>
      </div>
      <div className="mb-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">
          {asset.linkedVault.apy}%
        </span>
        <span className="text-sm text-[#B0B0B0]">APY</span>
      </div>
      <Link href={`/vault/${asset.linkedVault.vaultId}`}>
        <Button className="w-full bg-[#4CAF50] text-white hover:bg-[#45a049]">
          Visit Vault Details
          <ArrowRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  )
}
