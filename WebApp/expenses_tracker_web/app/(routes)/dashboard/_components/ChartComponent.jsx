'use client'

import React, { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

import { getCategorySummary } from '@/utils/CommonFunction'
import { categoryData } from '@/utils/Data/categoryData'

function ChartComponent() {

  const [data, setData] = useState([])

  useEffect(() => {
    const chartData = categoryData.map((cat) => {
      const summary = getCategorySummary(cat)

      return {
        name: cat.name,
        totalSpend: summary.totalSpend,
        amount: summary.assignedBudget,
      }
    })

    setData(chartData)
  }, [])

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-6">Activity</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />

          {/* Spend */}
          <Bar
            dataKey="totalSpend"
            fill="#4338CA"
            radius={[6, 6, 0, 0]}
          />

          {/* Budget */}
          <Bar
            dataKey="amount"
            fill="#A5B4FC"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ChartComponent
