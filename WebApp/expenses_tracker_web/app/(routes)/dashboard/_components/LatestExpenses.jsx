'use client'

import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import ExpenseItem from './ExpenseItem'
import { expenseData } from '../../../../utils/Data/expenseData'

function LatestExpenses() {
  const { user, isLoaded } = useUser()
  const [expenses, setExpenses] = useState([])

  useEffect(() => {
    if (!isLoaded || !user) return

    const sortedExpenses = [...expenseData]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 5) // ✅ only latest 5

    setExpenses(sortedExpenses)
  }, [user, isLoaded])

  // ✅ delete handler
  const handleDelete = (id) => {
    setExpenses(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-6">
        Latest Expenses
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">

          {/* Header */}
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600">
              <th className="py-3 px-4 rounded-l-lg">Name</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4 rounded-r-lg">Action</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y">
            {expenses.length > 0 ? (
              expenses.map((expense) => (
                <ExpenseItem
                  key={expense.id}
                  item={expense}          // ✅ fixed prop name
                  onDelete={handleDelete} // ✅ delete working
                />
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No expenses found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  )
}

export default LatestExpenses
