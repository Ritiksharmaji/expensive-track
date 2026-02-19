// utils/categoryItemFunctions.jsx
export const fetchCategoryItems = async (categoryId) => {
  if (!categoryId) throw new Error("Missing categoryId");

  const res = await fetch(`/api/categoryItems?categoryId=${categoryId}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch category items");
  }

  const result = await res.json();
  return result.data || [];
};

export const createCategoryItem = async ({ name, cost, category_id, note, imageBase64 }) => {
  const res = await fetch(`/api/categoryItems`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, cost, category_id, note, imageBase64 }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to create category item");
  }

  const result = await res.json();
  return result.data;
};

export const updateCategoryItem = async ({ id, name, cost, note, imageBase64 }) => {
  if (!id) throw new Error("Missing item ID");

  const res = await fetch(`/api/categoryItems`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, name, cost, note, imageBase64 }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to update category item");
  }

  const result = await res.json();
  return result.data;
};

export const deleteCategoryItem = async (id) => {
  if (!id) throw new Error("Missing item ID");

  const res = await fetch(`/api/categoryItems?id=${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to delete category item");
  }

  const result = await res.json();
  return result.data;
};

export const deleteAllCategoryItems = async (categoryId) => {
  if (!categoryId) throw new Error("Missing categoryId");

  const res = await fetch(`/api/categoryItems?categoryId=${categoryId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
  const text = await res.text(); // read the raw HTML or error text
  throw new Error(text || "Failed to delete");
}

  const data = await res.json(); // safe to parse JSON now
  console.log(data);
};