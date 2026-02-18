'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { UserButton } from '@clerk/nextjs'
import { 
  LayoutGrid, 
  ArrowLeftRight, 
  Wallet, 
  BarChart3
} from 'lucide-react'
import { usePathname } from 'next/navigation'

function SideNav() {

  const pathname = usePathname()

  const menuLists = [
    { id: 1, name: 'Dashboard', icon: LayoutGrid, path: '/dashboard' },
    { id: 2, name: 'Budgets', icon: ArrowLeftRight, path: '/dashboard/budgets' },
    { id: 3, name: 'Expenses', icon: Wallet, path: '/dashboard/expenses' },
    { id: 4, name: 'Upgrade', icon: BarChart3, path: '/dashboard/upgrade' },
    { id: 5, name: 'Reports', icon: BarChart3, path: '/dashboard/reports' },
  ]

  return (
    <aside className="h-screen w-64 bg-white border-r flex flex-col justify-between px-6 py-8">

      {/* TOP SECTION */}
      <div>
        <Image 
          src="/logo.svg" 
          alt="Logo" 
          width={160} 
          height={40} 
          className="mx-auto mb-12"
          priority
        />

        <nav>
            <ul className="space-y-3">
                {menuLists.map((menu) => {
                    const Icon = menu.icon
                    const isActive = pathname === menu.path

                    return (
                    <li key={menu.id}>
                        <Link
                        href={menu.path}
                        className={`
                            flex items-center gap-3 px-4 py-3 rounded-xl
                            transition-all duration-200
                            ${
                            isActive
                                ? 'bg-primary text-white shadow-md'
                                : 'text-gray-600 hover:bg-primary/10 hover:text-primary'
                            }
                        `}
                        >
                        <Icon size={20} />
                        <span className="text-sm font-medium">
                            {menu.name}
                        </span>
                        </Link>
                    </li>
                    )
                })}
            </ul>
        </nav>
      </div>

      {/* BOTTOM PROFILE */}
      <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl shadow-sm">
        <UserButton afterSignOutUrl="/" />
        <div>
          <p className="text-sm font-medium">Profile</p>
          <p className="text-xs text-gray-500">Manage account</p>
        </div>
      </div>

    </aside>
  )
}

export default SideNav
