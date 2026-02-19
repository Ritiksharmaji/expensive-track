'use client'
import { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import BudgetItem from './BudgetItem'
import CreateBudgetModal from './CreateBudgetModal'
import { fetchCategories } from '@/utils/budgetFunctions'

export default function BudgetList({
  budgets = [],
  showCreateCard = false,
  limit = null,
  variant = 'grid',
}) {
  const isGrid = variant === 'grid'
  const { user, isLoaded } = useUser()
  const [categories, setCategories] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const displayedBudgets = limit ? categories.slice(0, limit) : categories

  useEffect(() => {
    if (isLoaded && user) {
      const email = user.primaryEmailAddress?.emailAddress
      fetchCategories(email).then((data) => setCategories(data))
    }
  }, [user, isLoaded])

  const handleBudgetCreated = (newBudget) => {
    setCategories([newBudget, ...categories])
  }

  return (
    <>
      <div
        className={
          isGrid
            ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
            : 'flex flex-col gap-4'
        }
      >
        {/* Create Budget Card */}
        {showCreateCard && (
          <div
            onClick={() => setIsModalOpen(true)}
            className={
              isGrid
                ? 'flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 text-gray-500 hover:bg-gray-50 cursor-pointer transition'
                : 'flex items-center justify-center border-2 border-dashed rounded-lg p-4 text-gray-500 hover:bg-gray-50 transition'
            }
          >
            <span className="text-xl font-semibold">+ Create Budget</span>
          </div>
        )}

        {/* Budget Items */}
        {displayedBudgets.map((cat) => (
          <BudgetItem key={cat.id} cat={cat} isGrid={isGrid} />
        ))}
      </div>

      {/* Modal */}
      <CreateBudgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={handleBudgetCreated}
        userEmail={user?.primaryEmailAddress?.emailAddress}
      />
    </>
  )
}
