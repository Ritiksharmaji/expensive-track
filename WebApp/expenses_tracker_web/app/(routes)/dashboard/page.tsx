import OverAllDetails from "./_components/OverAllDetails"
import ChartComponent from "./_components/ChartComponent"
import LatestBudgets from "./_components/LatestBudgets"
import LatestExpenses from "./_components/LatestExpenses"

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-8">

      {/* Top Summary */}
      <OverAllDetails
        name="Game Play"
        totalBudget={15100}
        totalSpend={4830}
        totalBudgets={5}
      />

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          <ChartComponent />
          <LatestExpenses />   {/* 👈 Bottom Left */}
        </div>

        {/* RIGHT SIDE */}
        <div>
          <LatestBudgets />
        </div>

      </div>

    </div>
  )
}
