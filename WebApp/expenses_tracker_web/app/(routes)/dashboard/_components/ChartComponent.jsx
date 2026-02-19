'use client'

import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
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

import { getCategorySummary, fetchCategories } from '@/utils/CommonFunction'

function ChartComponent() {
  const { user, isLoaded } = useUser()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadChartData = async () => {
      try {
        const email = user?.primaryEmailAddress?.emailAddress
        if (!email) return

        // ✅ Fetch categories from API
        const categories = await fetchCategories(email)

        // ✅ Transform into chart format
        const chartData = categories.map((cat) => {
          const summary = getCategorySummary(cat)

          return {
            name: cat.name,
            totalSpend: summary.totalSpend,
            amount: summary.assignedBudget,
          }
        })

        setData(chartData)
      } catch (error) {
        console.error("Error loading chart data:", error)
      } finally {
        setLoading(false)
      }
    }

    if (isLoaded && user) {
      loadChartData()
    }
  }, [isLoaded, user])

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-6">Activity</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading chart...</p>
      ) : (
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
      )}
    </div>
  )
}

export default ChartComponent
