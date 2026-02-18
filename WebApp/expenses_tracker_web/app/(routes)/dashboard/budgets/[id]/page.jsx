'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function BudgetDetailsPage() {
  const router = useRouter()

  // Static Budget Data
  const budget = {
    id: 1,
    name: 'Shopping',
    total: 2300,
    spend: 150,
    items: 1,
    icon: '🛍️',
  }

  const [expenses, setExpenses] = useState([
    { id: 1, name: 'Shirts Adidas', amount: 150, date: '20/04/2024' },
  ])

  const [expenseName, setExpenseName] = useState('')
  const [expenseAmount, setExpenseAmount] = useState('')

  const remaining = budget.total - budget.spend
  const percentage = (budget.spend / budget.total) * 100

  const addExpense = () => {
    if (!expenseName || !expenseAmount) return

    const newExpense = {
      id: Date.now(),
      name: expenseName,
      amount: Number(expenseAmount),
      date: new Date().toLocaleDateString(),
    }

    setExpenses([...expenses, newExpense])
    setExpenseName('')
    setExpenseAmount('')
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id))
  }

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-xl">←</button>
          <h1 className="text-2xl font-bold">My Expenses</h1>
        </div>

        <div className="flex gap-3">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
            ✏️ Edit
          </button>
          <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
            🗑 Delete
          </button>
        </div>
      </div>

      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Budget Summary Card */}
        <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-gray-100 p-3 rounded-full text-xl">
                {budget.icon}
              </div>
              <div>
                <h3 className="font-semibold">{budget.name}</h3>
                <p className="text-sm text-gray-500">
                  {budget.items} Item
                </p>
              </div>
            </div>

            <h3 className="font-semibold text-indigo-600">
              ${budget.total}
            </h3>
          </div>

          <div className="flex justify-between text-sm text-gray-500">
            <span>${budget.spend} Spend</span>
            <span>${remaining} Remaining</span>
          </div>

          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-2 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Add Expense Form */}
        <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
          <h2 className="font-semibold text-lg">Add Expense</h2>

          <div>
            <label className="text-sm text-gray-600">Expense Name</label>
            <input
              type="text"
              placeholder="e.g. Bedroom Decor"
              value={expenseName}
              onChange={(e) => setExpenseName(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Expense Amount</label>
            <input
              type="number"
              placeholder="e.g. 1000"
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>

          <button
            onClick={addExpense}
            className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600"
          >
            Add New Expense
          </button>
        </div>

      </div>

      {/* Latest Expenses Table */}
      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <h2 className="font-semibold text-lg mb-4">Latest Expenses</h2>

        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} className="border-t">
                <td className="p-3">{expense.name}</td>
                <td className="p-3">${expense.amount}</td>
                <td className="p-3">{expense.date}</td>
                <td className="p-3">
                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    🗑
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
