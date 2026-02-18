import { UserButton } from '@clerk/nextjs'
import { User } from 'lucide-react'
import React from 'react'

function DashboardHeader() {
  return (
    <div className='p-5 shadow-sm border-b flex justify-between'>
        {/* seach bar */}
        <div>
            <h1>Search-Bar</h1>
        </div>
        {/* this is for userPorfile and notification */}
        <div>
            <UserButton/>
        </div>
        
    </div>
  )
}

export default DashboardHeader