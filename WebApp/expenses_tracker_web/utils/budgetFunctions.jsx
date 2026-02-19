// Fetch categories
export const fetchCategories = async (email) => {
  const res = await fetch("/api/categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const result = await res.json();
  return result.data || [];
};

// Create budget
export const createBudget = async ({ name, assigned_budget, icon, created_by }) => {
  const res = await fetch("/api/categories", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, assigned_budget, icon, created_by }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to create budget");
  }

  const result = await res.json();
  return result.data;
};

// Update budget
export const updateBudget = async (id, updatedData) => {
  if (!id) throw new Error("Missing category ID");

  const res = await fetch("/api/categories", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...updatedData }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to update budget");
  }

  const result = await res.json();
  return result.data;
};

// Delete budget
export const deleteBudget = async (id) => {
  if (!id) throw new Error("Missing category ID");

  const res = await fetch(`/api/categories?id=${id}`, { method: "DELETE" });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to delete budget");
  }

  const result = await res.json();
  return result.data;
};
