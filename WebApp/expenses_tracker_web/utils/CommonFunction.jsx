export const  fetchCategories = async (email) => {
  const res = await fetch("/api/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  const result = await res.json();
  return result.data;
};


export const calculateDashboard = (data) => {
  let totalBudgets = data.length;
  let totalBudgetAmount = 0;
  let totalExpenses = 0;

  data.forEach((budget) => {
    // Total Budget
    totalBudgetAmount += budget.assigned_budget || 0;

    // Total Expenses inside CategoryItems
    const expenseSum = budget.CategoryItems?.reduce(
      (sum, item) => sum + (item.cost || 0),
      0
    );

    totalExpenses += expenseSum;
  });

  const remainingBalance = totalBudgetAmount - totalExpenses;

  return {
    totalBudgets,
    totalBudgetAmount,
    totalExpenses,
    remainingBalance,
  };
};


export const getCategorySummary = (category) => {
  const assignedBudget = category.assigned_budget || 0;

  const totalSpend = category.CategoryItems?.reduce(
    (sum, item) => sum + (item.cost || 0),
    0
  ) || 0;

  const remaining = assignedBudget - totalSpend;

  const percentage = assignedBudget
    ? (totalSpend / assignedBudget) * 100
    : 0;
  const categoryName = category.name || "undefineName";

  return {
    assignedBudget,
    totalSpend,
    remaining,
    percentage,
    categoryName
  };
};


// Get all expenses for a user (with email filter)
export const fetchExpenses = async (email) => {
  const res = await fetch(`/api/expenses?email=${email}`);
  return await res.json();
};


