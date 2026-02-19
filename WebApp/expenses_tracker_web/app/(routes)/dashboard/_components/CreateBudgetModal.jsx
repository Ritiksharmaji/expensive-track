'use client'

import { useState } from 'react'
import { createBudget } from '@/utils/budgetFunctions'

const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#EF4444', '#F97316'] // Blue, Green, Purple, Red, Orange

export default function CreateBudgetModal({ isOpen, onClose, onCreated, userEmail }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [icon, setIcon] = useState('💰') 
  const [color, setColor] = useState(COLORS[0])
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleCreate = async () => {
    if (!name || !amount) return alert('Please enter budget name and amount')

    setLoading(true)
    try {
      const newBudget = await createBudget({
        name,
        assigned_budget: Number(amount),
        icon,
        color,
        created_by: userEmail
      })

      onCreated(newBudget)
      setName('')
      setAmount('')
      setIcon('💰')
      setColor(COLORS[0])
      onClose()
    } catch (err) {
      console.error(err)
      alert('Failed to create budget')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-opacity-30 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white/70 backdrop-blur-lg rounded-xl w-96 p-6 shadow-lg z-10">
        <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800" onClick={onClose}>✕</button>
        <h2 className="text-xl font-bold mb-4">Create New Budget</h2>

        {/* Emoji Icon Selector */}
        <div className="mb-4 flex items-center gap-2 cursor-pointer" onClick={() => {
          const newIcon = prompt('Enter emoji for budget icon', icon)
          if (newIcon) setIcon(newIcon)
        }}>
          <span className="text-3xl">{icon}</span>
          <span className="text-gray-500">Click to change icon</span>
        </div>

        {/* Color Picker */}
        <div className="mb-4 flex items-center gap-2">
          {COLORS.map((c) => (
            <div 
              key={c} 
              className={`w-8 h-8 rounded-full cursor-pointer border-2 ${color === c ? 'border-black' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        {/* Budget Name */}
        <div className="mb-4">
          <label className="block text-gray-600 text-sm">Budget Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Home Decor" className="w-full border rounded-lg p-2 mt-1" />
        </div>

        {/* Budget Amount */}
        <div className="mb-4">
          <label className="block text-gray-600 text-sm">Budget Amount</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 5000$" className="w-full border rounded-lg p-2 mt-1" />
        </div>

        <button className={`w-full py-2 rounded-lg text-white ${loading ? 'bg-gray-400' : 'bg-indigo-500 hover:bg-indigo-600'}`} onClick={handleCreate} disabled={loading}>
          {loading ? 'Creating...' : 'Create Budget'}
        </button>
      </div>
    </div>
  )
}