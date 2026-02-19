'use client'

import { useState, useEffect } from 'react'
import { updateBudget } from '@/utils/budgetFunctions'

export default function EditBudgetModal({ isOpen, onClose, budget, onUpdated }) {
  const [name, setName] = useState('')
  const [assignedBudget, setAssignedBudget] = useState('')
  const [icon, setIcon] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (budget) {
      setName(budget.name)
      setAssignedBudget(budget.assigned_budget)
      setIcon(budget.icon)
    }
  }, [budget])

  if (!isOpen) return null

  const handleUpdate = async () => {
    if (!name || !assignedBudget) return alert('Please enter name and budget')
    setLoading(true)
    try {
      const updated = await updateBudget(budget.id, {
        name,
        assigned_budget: Number(assignedBudget),
        icon,
      })
      onUpdated(updated)
      onClose()
    } catch (err) {
      console.error(err)
      alert('Failed to update budget')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl w-96 p-6 shadow-lg z-10">
        <button
          className="absolute top-3 right-3"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4">Edit Budget</h2>

        <div className="space-y-2">
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border rounded-lg p-2"
            placeholder="Budget Name"
          />
          <input
            type="number"
            value={assignedBudget}
            onChange={e => setAssignedBudget(e.target.value)}
            className="w-full border rounded-lg p-2"
            placeholder="Assigned Budget"
          />
          <input
            type="text"
            value={icon}
            onChange={e => setIcon(e.target.value)}
            className="w-full border rounded-lg p-2"
            placeholder="Icon"
          />
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            {loading ? 'Updating...' : 'Update Budget'}
          </button>
        </div>
      </div>
    </div>
  )
}
