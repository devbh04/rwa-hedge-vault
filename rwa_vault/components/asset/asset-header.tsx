'use client'

import Link from 'next/link'
import {
  CheckCircleIcon,
  DocumentTextIcon,
  MapPinIcon,
  ShareIcon,
} from '@heroicons/react/24/outline'
import { PlusIcon } from '@heroicons/react/24/solid'
import { Button } from '@/components/ui/button'
import { AssetDetail } from '@/lib/store'

interface AssetHeaderProps {
  asset: AssetDetail
  vaultName: string
  vaultId: string
}

export default function AssetHeader({ asset, vaultName, vaultId }: AssetHeaderProps) {
  return (
    <div className="mb-8">
      {/* Breadcrumbs */}
      <div className="mb-4 flex items-center gap-2 text-sm text-[#B0B0B0]">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href="/" className="hover:text-white">
          Assets
        </Link>
        <span>/</span>
        <span className="text-white">{asset.name}</span>
      </div>

      {/* Title and Actions */}
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex-1">
          <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">
            {asset.name}
          </h1>
          <p className="mb-4 text-sm text-[#B0B0B0]">
            Asset ID: {asset.assetId} • {asset.assetType}
          </p>

          {/* Status Indicators */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#4CAF50]"></div>
              <span className="text-sm text-[#B0B0B0]">
                Status: <span className="text-white">{asset.status}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="h-4 w-4 text-[#4CAF50]" />
              <span className="text-sm text-[#B0B0B0]">
                Risk Score: <span className="text-white">{asset.riskScore}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <DocumentTextIcon className="h-4 w-4 text-[#B0B0B0]" />
              <span className="text-sm text-[#B0B0B0]">
                Audited: <span className="text-white">{asset.auditStatus}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-[#B0B0B0]" />
              <span className="text-sm text-[#B0B0B0]">{asset.location}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="border-[#2A2A2A] bg-[#1E1E1E] text-white hover:border-[#4CAF50]"
          >
            <ShareIcon className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button onClick={()=>{window.open(`/vault/${vaultId}`, '_blank')}} className="bg-[#4CAF50] text-white hover:bg-[#45a049]">
            <PlusIcon className="mr-2 h-4 w-4" />
            Invest in Vault
          </Button>
        </div>
      </div>
    </div>
  )
}
