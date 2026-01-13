'use client'

import { useLogin, usePrivy } from '@privy-io/react-auth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Wallet } from 'lucide-react'

const Navbar = () => {
    const router = useRouter()
    const { ready, authenticated, user, logout } = usePrivy()
    const { login } = useLogin({
        onComplete(user, isNewUser) {
            console.log('Login successful', { user, isNewUser })
        },
        onError(error) {
            console.error('Login error', error)
        },
    })

    return (
        <nav className='fixed top-0 left-0 z-50 w-full border-b border-[#2A2A2A] bg-[#121212]'>
            <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-2 md:px-0'>
                <Link href='/' className='text-xl font-bold flex items-center gap-2 text-white'>
                    <img src='/logo.png' alt='RWA Vault' className='h-10'/>
                    RWA Vault
                </Link>

                <div className='flex items-center space-x-4'>
                    {ready && authenticated ? (
                        <>
                            <Link
                                href='/wallet'
                                className='rounded-md px-4 py-2 text-sm font-medium text-white transition-colors hover:text-white bg-[#4CAF50] hover:bg-[#45A049]'
                            >
                                <Wallet className='h-4 w-4' />
                            </Link>
                            <div className='text-sm md:visible hidden text-[#B0B0B0]'>
                                {user?.email?.address || user?.wallet?.address?.slice(0, 6) + '...' + user?.wallet?.address?.slice(-4)}
                            </div>
                            <button
                                onClick={() => logout()}
                                className='rounded-md bg-[#2A2A2A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3A3A3A]'
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => login()}
                                disabled={!ready}
                                className='rounded-md bg-[#4CAF50] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#45A049] disabled:cursor-not-allowed disabled:opacity-50'
                            >
                                Login
                            </button>
                            <button
                                onClick={() => login()}
                                disabled={!ready}
                                className='rounded-md border border-[#4CAF50] px-4 py-2 text-sm font-semibold text-[#4CAF50] transition-colors hover:bg-[#4CAF50] hover:text-white disabled:cursor-not-allowed disabled:opacity-50'
                            >
                                Sign Up
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
