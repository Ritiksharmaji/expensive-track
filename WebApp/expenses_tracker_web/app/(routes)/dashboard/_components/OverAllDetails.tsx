'use client'

import React from 'react'
import { PiggyBank, Receipt, Wallet } from 'lucide-react'

interface Props {
  name?: string
  totalBudget: number
  totalSpend: number
  totalBudgets: number
}

export default function OverAllDetails({
  name = "User",
  totalBudget=100,
  totalSpend=100,
  totalBudgets=10,
}: Props) {

  const cards = [
    {
      title: "Total Budget",
      value: `$${totalBudget}`,
      icon: PiggyBank,
    },
    {
      title: "Total Spend",
      value: `$${totalSpend}`,
      icon: Receipt,
    },
    {
      title: "No. Of Budget",
      value: totalBudgets,
      icon: Wallet,
    },
  ]

  return (
    <div className="space-y-8">

      {/* Greeting Section */}
      <div>
        <h1 className="text-3xl font-bold">
          Hi, {name} ✌️
        </h1>
        <p className="text-gray-500 mt-2">
          Here's what happening with your money, Lets Manage your expense
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon

          return (
            <div
              key={index}
              className="bg-white border rounded-xl p-6 shadow-sm flex items-center justify-between hover:shadow-md transition"
            >
              <div>
                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>
                <h2 className="text-2xl font-bold mt-2">
                  {card.value}
                </h2>
              </div>

              <div className="bg-indigo-600 p-3 rounded-full text-white">
                <Icon size={20} />
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}
