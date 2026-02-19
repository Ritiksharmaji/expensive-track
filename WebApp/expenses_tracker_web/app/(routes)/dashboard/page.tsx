"use client";
import OverAllDetails from "./_components/OverAllDetails";
import ChartComponent from "./_components/ChartComponent";
import LatestBudgets from "./_components/LatestBudgets";
import LatestExpenses from "./_components/LatestExpenses";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { calculateDashboard } from "@/utils/CommonFunction";
import { fetchCategories } from "@/utils/budgetFunctions";

export default function DashboardPage() {
  const { user, isLoaded } = useUser();

  const [categories, setCategories] = useState([]);

  const [remainingBalance, setRemainingBalance] = useState(0);
  const [totalBudgetAmount, setTotalBudgetAmount] = useState(0);
  const [totalBudgets, setTotalBudgets] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);

  // ✅ Fetch Data
  useEffect(() => {
    if (isLoaded && user) {
      const email = user.primaryEmailAddress?.emailAddress;

      fetchCategories(email).then((data) => {
        setCategories(data || []);
      });
    }
  }, [user, isLoaded]);

  // ✅ Calculate Dashboard (FIXED)
  useEffect(() => {
    if (categories.length > 0) {
      const result = calculateDashboard(categories);

      setTotalBudgetAmount(result.totalBudgetAmount);
      setRemainingBalance(result.remainingBalance);
      setTotalBudgets(result.totalBudgets);
      setTotalExpenses(result.totalExpenses);
    }
  }, [categories]);

  return (
    <div className="p-6 space-y-8">

      {/* Top Summary */}
      <OverAllDetails
        name="Dashboard"
        totalBudget={totalBudgetAmount}
        totalSpend={totalExpenses}
        totalBudgets={totalBudgets}
      />

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          <ChartComponent 
            totalBudget={totalBudgetAmount}
            totalExpenses={totalExpenses}
          />
          <LatestExpenses />
        </div>

        {/* RIGHT SIDE */}
        <div>
          <LatestBudgets />
        </div>

      </div>

    </div>
  );
}
