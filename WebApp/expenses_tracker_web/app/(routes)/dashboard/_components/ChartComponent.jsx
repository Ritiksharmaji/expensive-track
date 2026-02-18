'use client'

import React from 'react'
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

const data = [
  { name: 'Shopping', totalSpend: 150, amount: 2300 },
  { name: 'Home Decor', totalSpend: 3200, amount: 7000 },
  { name: 'Garden', totalSpend: 100, amount: 1500 },
  { name: 'Car', totalSpend: 200, amount: 2500 },
  { name: 'Youtube', totalSpend: 1000, amount: 6000 },
]

function ChartComponent() {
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

          <Bar
            dataKey="totalSpend"
            fill="#4338CA"
            radius={[6, 6, 0, 0]}
          />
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
