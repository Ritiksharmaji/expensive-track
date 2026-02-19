"use client";

import ExpenseItem from "./ExpenseItem";

export default function ExpensesList({ expenses, onDelete, limit }) {

  const displayExpenses = limit
    ? expenses.slice(0, limit)
    : expenses;

  return (
    <div className="overflow-x-auto">
      
      <table className="w-full text-sm">

        {/* Header */}
        <thead>
          <tr className="bg-gray-100 text-gray-600 text-left">
            <th className="py-3 px-4 rounded-l-xl">Name</th>
            <th className="py-3 px-4">Amount</th>
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4 rounded-r-xl">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y">
          {displayExpenses.length > 0 ? (
            displayExpenses.map((item) => (
              <ExpenseItem
                key={item.id}
                item={item}
                onDelete={onDelete}
              />
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="text-center py-6 text-gray-500"
              >
                No expenses found
              </td>
            </tr>
          )}
        </tbody>

      </table>

    </div>
  );
}
