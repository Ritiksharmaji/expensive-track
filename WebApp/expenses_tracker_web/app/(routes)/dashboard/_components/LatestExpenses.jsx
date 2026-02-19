'use client'

import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import ExpenseItem from './ExpenseItem'
import { fetchExpenses } from '@/utils/CommonFunction'
import {deleteCategoryItem} from "@/utils/categoryItemFunctions";

function LatestExpenses() {
  const { user, isLoaded } = useUser()
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const email = user?.primaryEmailAddress?.emailAddress
        if (!email) return

        const data = await fetchExpenses(email)

        // ✅ sort + take latest 5
        const latestFive = [...data]
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 5)

        setExpenses(latestFive)
      } catch (error) {
        console.error("Error fetching latest expenses:", error)
      } finally {
        setLoading(false)
      }
    }

    if (isLoaded && user) {
      loadExpenses()
    }
  }, [isLoaded, user])

  // ✅ delete handler (backend + UI)
  const handleDelete = async (id) => {
    try {
      await deleteCategoryItem(id)

      setExpenses(prev =>
        prev.filter(item => item.id !== id)
      )
    } catch (error) {
      console.error("Error deleting expense:", error)
    }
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
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : expenses.length > 0 ? (
              expenses.map((expense) => (
                <ExpenseItem
                  key={expense.id}
                  item={expense}
                  onDelete={handleDelete}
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
