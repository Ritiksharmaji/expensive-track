'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { fetchCategories,calculateDashboard } from '../../../../utils/CommonFunction'
import BudgetItem from './BudgetItem'

export default function BudgetList({
  budgets = [],
  showCreateCard = false,
  limit = null,
  variant = 'grid',
}) {
  const isGrid = variant === 'grid'
  const { user, isLoaded } = useUser()
  const [categories, setCategories] = useState([])

  const displayedBudgets = limit
    ? categories.slice(0, limit)
    : categories

  useEffect(() => {
    if (isLoaded && user) {
      const email = user.primaryEmailAddress?.emailAddress

      fetchCategories(email).then((data) => {
        setCategories(data)
      })
    }
  }, [user, isLoaded])

  console.log("categories in budgetlist", categories)
  const result = calculateDashboard(categories);
  console.log("data:",result);
  

  return (
    <div
      className={
        isGrid
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
          : 'flex flex-col gap-4'
      }
    >
      {/* Create Budget Card FIRST */}
      {showCreateCard && (
        <Link
          href="/dashboard/budgets"
          className={
            isGrid
              ? 'flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 text-gray-500 hover:bg-gray-50 cursor-pointer transition'
              : 'flex items-center justify-center border-2 border-dashed rounded-lg p-4 text-gray-500 hover:bg-gray-50 transition'
          }
        >
          <span className="text-xl font-semibold">
            + Create Budget
          </span>
        </Link>
      )}

      {/* Budget Items */}
      {displayedBudgets.map((cat) => (
        <BudgetItem
          key={cat.id}
          cat={cat}
          isGrid={isGrid}
        />
      ))}
    </div>
  )
}
