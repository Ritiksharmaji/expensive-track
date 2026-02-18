'use client'

import Link from 'next/link'

export default function BudgetList({
  budgets = [],
  showCreateCard = false,
  limit = null,
  variant = 'grid',
}) {
  const displayedBudgets = limit
    ? budgets.slice(0, limit)
    : budgets

  const isGrid = variant === 'grid'

  return (
    <div
      className={
        isGrid
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
          : 'flex flex-col gap-4'
      }
    >
      {/* ✅ Create Budget Card FIRST */}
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

      {/* Budgets */}
      {displayedBudgets.map((budget) => {
        const remaining = budget.total - budget.spend
        const percentage = (budget.spend / budget.total) * 100

        return (
          <Link
            key={budget.id}
            href={`/dashboard/budgets/${budget.id}`}
            className={
              isGrid
                ? 'bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition space-y-4'
                : 'border rounded-lg p-4 hover:bg-gray-50 transition'
            }
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-sm">
                  {budget.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {budget.items} Item
                </p>
              </div>

              <h3 className="font-semibold text-indigo-600 text-sm">
                ${budget.total}
              </h3>
            </div>

            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>${budget.spend} Spend</span>
              <span>${remaining} Remaining</span>
            </div>

            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className="bg-indigo-600 h-1.5 rounded-full transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </Link>
        )
      })}
    </div>
  )
}
