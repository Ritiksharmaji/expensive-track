'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { fetchCategories, updateBudget, deleteBudget } from '@/utils/budgetFunctions'
import { fetchCategoryItems, createCategoryItem, updateCategoryItem, 
  deleteCategoryItem ,  deleteAllCategoryItems} from '@/utils/categoryItemFunctions';
import EditBudgetModal from '../../_components/EditBudgetModal'
export default function BudgetDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const { user, isLoaded } = useUser()
  const categoryId = params?.id

  // Budget state
  const [budget, setBudget] = useState(null)
  const [budgetName, setBudgetName] = useState('')
  const [budgetTotal, setBudgetTotal] = useState('')
  const [budgetIcon, setBudgetIcon] = useState('')
  const [editingBudget, setEditingBudget] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  // Expenses state
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  // Expense form state
  const [expenseName, setExpenseName] = useState('')
  const [expenseAmount, setExpenseAmount] = useState('')
  const [selectedImageBase64, setSelectedImageBase64] = useState(null)
  const [note, setNote] = useState('')

  // Computed values
  const totalSpend = expenses.reduce((acc, curr) => acc + curr.amount, 0)
  const remaining = budget ? budget.assigned_budget - totalSpend : 0
  const percentage = budget ? (totalSpend / budget.assigned_budget) * 100 : 0

  // Load budget & expenses
  useEffect(() => {
    const loadBudget = async () => {
      if (!isLoaded || !user || !categoryId) return
      try {
        const email = user.primaryEmailAddress?.emailAddress
        if (!email) return

        const categories = await fetchCategories(email)
        const category = categories.find(cat => cat.id === Number(categoryId))
        if (!category) return setLoading(false)

        // Set budget state
        setBudget({
          id: category.id,
          name: category.name,
          assigned_budget: category.assigned_budget,
          icon: category.icon,
          items: category.CategoryItems.length,
        })
        setBudgetName(category.name)
        setBudgetTotal(category.assigned_budget)
        setBudgetIcon(category.icon)

        // Map expenses
        setExpenses(
          category.CategoryItems.map(item => ({
            id: item.id,
            name: item.name,
            amount: item.cost,
            note: item.note,
            imageBase64: item.image,
            date: new Date(item.created_at).toLocaleDateString(),
          }))
        )
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadBudget()
  }, [isLoaded, user, categoryId])

  // Update budget
  const saveBudget = async () => {
    if (!budgetName || !budgetTotal) return alert("Please enter name and total")
    try {
      const updated = await updateBudget(budget.id, {
        name: budgetName,
        assigned_budget: Number(budgetTotal),
        icon: budgetIcon,
      })

      setBudget({
        ...budget,
        name: updated.name,
        assigned_budget: updated.assigned_budget,
        icon: updated.icon,
      })
      setEditingBudget(false)
      alert("Budget updated successfully!")
    } catch (err) {
      console.error(err)
      alert("Failed to update budget")
    }
  }

  // Delete budget
  const removeBudget = async () => {
    if (!confirm(`Are you sure you want to delete this budget and all its expenses?`)) return
    try {
     const response = await deleteAllCategoryItems(categoryId);
     console.log("response from deleting  all items:", response);
      await deleteBudget(categoryId)
      alert("Budget deleted successfully!")
      router.push("/") // redirect to homepage or budgets list
    } catch (err) {
      console.error(err)
      alert("Failed to delete budget")
    }
  }

  // Add new expense
  const addExpense = async () => {
    if (!expenseName || !expenseAmount) return alert("Please enter expense name and amount")
    try {
      const savedItem = await createCategoryItem({
        name: expenseName,
        cost: Number(expenseAmount),
        category_id: categoryId,
        note,
        imageBase64: selectedImageBase64,
      })
      setExpenses([...expenses, {
        id: savedItem.id,
        name: savedItem.name,
        amount: savedItem.cost,
        note: savedItem.note,
        imageBase64: savedItem.image,
        date: new Date(savedItem.created_at).toLocaleDateString(),
      }])
      setExpenseName('')
      setExpenseAmount('')
      setNote('')
      setSelectedImageBase64(null)
    } catch (err) {
      console.error(err)
      alert("Failed to add expense")
    }
  }

  if (loading) return <div className="p-6 text-center text-gray-500">Loading budget...</div>
  if (!budget) return <div className="p-6 text-center text-red-500">Budget not found.</div>

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-xl">←</button>
          <h1 className="text-2xl font-bold">{budget.name} Budget</h1>
        </div>
        <div className="flex gap-3">
          {editingBudget ? (
            <button onClick={saveBudget} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Save</button>
          ) : 
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            ✏️ Edit
          </button>
        }
          <button onClick={removeBudget} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">🗑 Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Budget Summary */}
        <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
          {editingBudget ? (
            <div className="space-y-2">
              <input 
                type="text" 
                value={budgetName} 
                onChange={e => setBudgetName(e.target.value)}
                className="w-full border rounded-lg p-2" 
                placeholder="Budget Name" 
              />
              <input 
                type="number" 
                value={budgetTotal} 
                onChange={e => setBudgetTotal(e.target.value)}
                className="w-full border rounded-lg p-2" 
                placeholder="Assigned Budget" 
              />
              <input 
                type="text" 
                value={budgetIcon} 
                onChange={e => setBudgetIcon(e.target.value)}
                className="w-full border rounded-lg p-2" 
                placeholder="Icon" 
              />
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-gray-100 p-3 rounded-full text-xl">{budget.icon}</div>
                  <div>
                    <h3 className="font-semibold">{budget.name}</h3>
                    <p className="text-sm text-gray-500">{expenses.length} Items</p>
                  </div>
                </div>
                <h3 className="font-semibold text-indigo-600">${budget.assigned_budget}</h3>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>${totalSpend} Spent</span>
                <span>${remaining} Remaining</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${percentage}%` }} />
              </div>
            </>
          )}
        </div>

        {/* Add Expense Form */}
        <div className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
          <h2 className="font-semibold text-lg">Add Expense</h2>
          <div>
            <label className="text-sm text-gray-600">Expense Name</label>
            <input type="text" value={expenseName} onChange={e => setExpenseName(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Expense Amount</label>
            <input type="number" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Note (Optional)</label>
            <input type="text" value={note} onChange={e => setNote(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Upload Image (Optional)</label>
            <input type="file" accept="image/*"
              onChange={e => {
                const file = e.target.files[0]
                if (!file) return
                const reader = new FileReader()
                reader.readAsDataURL(file)
                reader.onload = () => setSelectedImageBase64(reader.result.split(',')[1])
              }}
              className="w-full mt-1"
            />
          </div>
          <button onClick={addExpense} className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600">Add New Expense</button>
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
              <th className="p-3">Note</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(expense => (
              <tr key={expense.id} className="border-t">
                <td className="p-3">{expense.name}</td>
                <td className="p-3">${expense.amount}</td>
                <td className="p-3">{expense.date}</td>
                <td className="p-3">{expense.note || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      <EditBudgetModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        budget={budget}
        onUpdated={updated => setBudget(updated)}
      />

    </div>
  )
}
