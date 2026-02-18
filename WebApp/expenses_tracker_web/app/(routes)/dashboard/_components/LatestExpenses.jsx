'use client'

import React from 'react'
import { Trash2 } from 'lucide-react'

const expenses = [
  { id: 1, name: 'Shirts Adidas', amount: 150, date: '20/04/2024', budgetId: 1 },
  { id: 2, name: 'Leaving Room', amount: 800, date: '20/04/2024', budgetId: 2 },
  { id: 3, name: 'Bath', amount: 1000, date: '20/04/2024', budgetId: 3 },
  { id: 4, name: 'Mowing', amount: 90, date: '20/04/2024', budgetId: 4 },
]


function LatestExpenses() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-6">Latest Expenses</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          
          {/* Table Header */}
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600">
              <th className="py-3 px-4 rounded-l-lg">Name</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4 rounded-r-lg">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y">
            {expenses.map((expense) => (
              <tr
                key={expense.id}
                className="hover:bg-gray-50 transition"
              >
                <td className="py-3 px-4 font-medium">
                  {expense.name}
                </td>
                <td className="py-3 px-4">
                  ${expense.amount}
                </td>
                <td className="py-3 px-4 text-gray-500">
                  {expense.date}
                </td>
                <td className="py-3 px-4">
                  <button className="text-red-500 hover:text-red-600 transition">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  )
}

export default LatestExpenses
