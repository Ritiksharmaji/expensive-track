"use client";

import { useEffect, useState } from "react";
import ExpensesList from "../_components/ExpensesList";
import { expenseData } from "@/utils/Data/expenseData";

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    setExpenses(expenseData);
  }, []);

  const handleDelete = (id) => {
    setExpenses((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          My Expenses
        </h1>
        <p className="text-gray-500">
          Track and manage your spending
        </p>
      </div>

      {/* Card Container */}
      <div className="bg-white rounded-2xl shadow-sm border p-4">
        <ExpensesList
          expenses={expenses}
          onDelete={handleDelete}
        />
      </div>

    </div>
  );
}
