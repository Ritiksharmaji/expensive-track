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


// ✅ Get all expenses
export const fetchExpenses = async (email) => {
  const res = await fetch(`/api/expenses?email=${email}`);

  const result = await res.json();
  console.log("API response for fetchExpenses:", result);

  return result; // ⚠️ IMPORTANT (not result.data)
};



// ✅ Create new expense
export const createExpense = async (expenseData) => {
  const res = await fetch("/api/expenses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expenseData),
  });

  const result = await res.json();
  return result.data;
};


// ✅ Delete expense
export const deleteExpense = async (id) => {
  const res = await fetch(`/api/expenses/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();
  return result;
};


// ✅ Update expense (optional but useful)
export const updateExpense = async (id, updatedData) => {
  const res = await fetch(`/api/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });

  const result = await res.json();
  return result.data;
};
