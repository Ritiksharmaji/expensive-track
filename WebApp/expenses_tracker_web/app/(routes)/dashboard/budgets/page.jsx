import BudgetList from '../_components/BudgetList'

const budgets = [
  { id: 1, name: 'Shopping', total: 2300, spend: 150, items: 1 },
  { id: 2, name: 'Home Decor', total: 5000, spend: 3200, items: 3 },
  { id: 3, name: 'Car', total: 4000, spend: 1000, items: 2 },
  { id: 4, name: 'Garden', total: 1500, spend: 300, items: 1 },
  { id: 5, name: 'Entertainment', total: 3000, spend: 1200, items: 4 },
  { id: 6, name: 'Travel', total: 8000, spend: 2000, items: 2 },
]

export default function BudgetsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">My Budgets</h1>

      <BudgetList
        budgets={budgets}
        showCreateCard={true}
        variant="grid"
        />
    </div>
  )
}
