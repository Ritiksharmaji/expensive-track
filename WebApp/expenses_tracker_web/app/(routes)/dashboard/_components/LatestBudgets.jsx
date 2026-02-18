import BudgetList from './BudgetList'

const budgets = [
  { id: 1, name: 'Shopping', total: 2300, spend: 150, items: 1 },
  { id: 2, name: 'Home Decor', total: 5000, spend: 3200, items: 3 },
  { id: 3, name: 'Car', total: 4000, spend: 1000, items: 2 },
  { id: 4, name: 'Garden', total: 1500, spend: 300, items: 1 },
  { id: 5, name: 'Entertainment', total: 3000, spend: 1200, items: 4 },
  { id: 6, name: 'Travel', total: 8000, spend: 2000, items: 2 },
]

export default function LatestBudgets() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border space-y-6">
      <h2 className="text-lg font-semibold">Latest Budgets</h2>

      <BudgetList
            budgets={budgets}
            limit={5}
            variant="compact"
          />
    </div>
  )
}
