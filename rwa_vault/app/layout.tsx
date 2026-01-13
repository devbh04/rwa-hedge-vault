'use client'

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PrivyProvider } from '@privy-io/react-auth'
import Navbar from '@/components/navbar'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>RWA Vault</title>
        <meta name="description" content="Real World Assets Vault" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PrivyProvider
          appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID as string}
          config={{
            embeddedWallets: {
              createOnLogin: 'all-users',
            },
            appearance: {
              theme: 'dark',
              accentColor: '#4CAF50',
            },
          }}
        >
          <Navbar />
          <main className='pt-16'>
            {children}
          </main>
        </PrivyProvider>
      </body>
    </html>
  );
}
