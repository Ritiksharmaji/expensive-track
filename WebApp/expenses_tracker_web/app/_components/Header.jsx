'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useUser, UserButton } from '@clerk/nextjs'

function Header() {
  const { isSignedIn } = useUser()

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50 h-20">
      <div className="mx-auto flex items-center justify-between px-5 h-full">
        
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="logo"
            width={160}
            height={40}
            className="cursor-pointer"
            priority
          />
        </Link>

        {isSignedIn ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <Link href="/sign-in">
            <Button variant="outline" size="lg">
              Sign In
            </Button>
          </Link>
        )}

      </div>
    </header>
  )
}

export default Header
