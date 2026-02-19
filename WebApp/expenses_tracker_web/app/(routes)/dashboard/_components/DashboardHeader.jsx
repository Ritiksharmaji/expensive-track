'use client'

import React from 'react'
import { UserButton } from '@clerk/nextjs'
import { Menu, Bell } from 'lucide-react'

export default function DashboardHeader({ onMobileMenuClick }) {
  return (
    <header className="flex items-center justify-between bg-white border-b px-4 py-3 md:px-6 shadow-sm">
      
      {/* Mobile Hamburger */}
      <button
        className="md:hidden p-2 rounded-md hover:bg-gray-100"
        onClick={onMobileMenuClick}
      >
        <Menu size={24} />
      </button>

      {/* Search Bar */}
      <div className="flex-1 px-3 md:px-6">
        <input
          type="text"
          placeholder="Search..."
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full hover:bg-gray-100">
          <Bell size={20} />
        </button>
        <UserButton />
      </div>
    </header>
  )
}