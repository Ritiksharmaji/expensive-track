'use client'

import Link from 'next/link'

export default function BudgetItem({ cat, isGrid }) {
  const total = cat.assigned_budget || 0
  const icon = cat.icon || '💰'
  const color = cat.color || '#8B5CF6' // default purple if no color

  const spend = cat.CategoryItems?.reduce(
    (sum, item) => sum + (item.cost || 0),
    0
  ) || 0

  const remaining = total - spend
  const percentage = total ? (spend / total) * 100 : 0

  return (
    <Link
      href={`/dashboard/budgets/${cat.id}`}
      className={
        isGrid
          ? 'bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition space-y-4'
          : 'border rounded-lg p-4 hover:bg-gray-50 transition'
      }
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div
            className="w-10 h-10 flex items-center justify-center rounded-full text-xl text-white"
            style={{ backgroundColor: color }}
          >
            {icon}
          </div>

          <div>
            <h3 className="font-semibold text-sm">{cat.name}</h3>
            <p className="text-xs text-gray-500">
              {cat.CategoryItems?.length || 0} Items
            </p>
          </div>
        </div>

        <h3 className="font-semibold text-indigo-600 text-sm">
          ${total}
        </h3>
      </div>

      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>${spend} Spend</span>
        <span>${remaining} Remaining</span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden mt-2">
        <div
          className="h-1.5 rounded-full transition-all"
          style={{
            width: `${percentage}%`,
            backgroundColor: color
          }}
        />
      </div>
    </Link>
  )
}