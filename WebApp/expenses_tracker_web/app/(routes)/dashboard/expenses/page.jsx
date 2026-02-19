"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import ExpensesList from "../_components/ExpensesList";
import { fetchExpenses, deleteExpense } from "../../../../utils/CommonFunction";
import {deleteCategoryItem ,fetchCategoryItems} from "@/utils/categoryItemFunctions";

export default function ExpensesPage() {
  const { user, isLoaded } = useUser();

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Load expenses with email
  const loadExpenses = async () => {
    try {
      const email = user?.primaryEmailAddress?.emailAddress;

      if (!email) return;

      const data = await fetchExpenses(email);
      setExpenses(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      loadExpenses();
    }
  }, [isLoaded, user]);

  // ✅ Delete
  const handleDelete = async (id) => {
    try {
      await deleteCategoryItem(id);

      setExpenses((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          My Expenses
        </h1>
        <p className="text-gray-500">
          Track and manage your spending
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-4">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <ExpensesList
            expenses={expenses}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
