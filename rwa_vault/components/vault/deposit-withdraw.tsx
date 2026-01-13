'use client'

import { useState } from 'react'
import { ShieldCheckIcon, CodeBracketIcon } from '@heroicons/react/24/outline'
import { Button } from '../ui/button'
import { useVaultStore } from '@/lib/store'

export default function DepositWithdraw() {
  const { userBalance, depositAmount, setDepositAmount, activeTab, setActiveTab } = useVaultStore()
  const [inputValue, setInputValue] = useState('')

  const handleMax = () => {
    setInputValue(userBalance.toString())
    setDepositAmount(userBalance)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    const numValue = parseFloat(value) || 0
    setDepositAmount(numValue)
  }

  const estimatedMonthlyReturn = depositAmount * 0.08 / 12

  return (
    <div className="sticky top-20 rounded-lg border border-[#2A2A2A] bg-[#1E1E1E] p-6">
      {/* Tabs */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setActiveTab('deposit')}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'deposit'
              ? 'bg-[#4CAF50] text-white'
              : 'bg-[#2A2A2A] text-[#B0B0B0] hover:bg-[#3A3A3A]'
          }`}
        >
          Deposit
        </button>
        <button
          onClick={() => setActiveTab('withdraw')}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === 'withdraw'
              ? 'bg-[#4CAF50] text-white'
              : 'bg-[#2A2A2A] text-[#B0B0B0] hover:bg-[#3A3A3A]'
          }`}
        >
          Withdraw
        </button>
      </div>

      {/* Amount Input */}
      <div className="mb-4">
        <label className="mb-2 block text-sm text-[#B0B0B0]">Amount</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="0.00"
            className="flex-1 rounded-lg border border-[#2A2A2A] bg-[#121212] px-4 py-3 text-white placeholder:text-[#B0B0B0] focus:border-[#4CAF50] focus:outline-none focus:ring-1 focus:ring-[#4CAF50]"
          />
          <div className="flex items-center gap-2">
            <button
              onClick={handleMax}
              className="rounded-lg bg-[#4CAF50] px-3 py-1 text-xs font-medium text-white hover:bg-[#45A049]"
            >
              MAX
            </button>
          </div>
        </div>
            <span className="text-sm text-[#B0B0B0]">Balance: {userBalance.toLocaleString()} USDC</span>
      </div>

      {/* Estimated Returns */}
      <div className="mb-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#B0B0B0]">Est. Monthly Return</span>
          <span className="font-semibold text-[#4CAF50]">+ ${estimatedMonthlyReturn.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#B0B0B0]">Fees (Hedging)</span>
          <span className="text-[#B0B0B0]">Included in APY</span>
        </div>
      </div>

      {/* Action Button */}
      <Button
        className="mb-4 w-full bg-[#4CAF50] text-white hover:bg-[#45A049]"
        onClick={() => {
          // Handle deposit/withdraw logic here
          console.log(`${activeTab} ${depositAmount} USDC`)
        }}
      >
        {activeTab === 'deposit' ? 'Deposit' : 'Withdraw'} USDC
      </Button>

      {/* Terms */}
      <p className="mb-6 text-xs text-[#B0B0B0]">
        By {activeTab === 'deposit' ? 'depositing' : 'withdrawing'}, you agree to the{' '}
        <a href="#" className="text-[#4CAF50] hover:underline">
          Terms of Service
        </a>
        .
      </p>

      {/* Additional Info */}
      <div className="space-y-3 border-t border-[#2A2A2A] pt-4">
        <div className="flex items-start gap-3">
          <ShieldCheckIcon className="h-5 w-5 text-[#4CAF50]" />
          <div>
            <div className="text-sm font-medium text-white">Insurance Fund</div>
            <div className="text-xs text-[#B0B0B0]">Additional $2M coverage</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CodeBracketIcon className="h-5 w-5 text-[#4CAF50]" />
          <div>
            <div className="text-sm font-medium text-white">Smart Contracts</div>
            <div className="text-xs text-[#B0B0B0]">Audited by Certik</div>
          </div>
        </div>
      </div>
    </div>
  )
}
