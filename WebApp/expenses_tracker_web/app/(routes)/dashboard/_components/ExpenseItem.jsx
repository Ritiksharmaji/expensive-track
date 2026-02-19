"use client";

import { Trash } from "lucide-react";

export default function ExpenseItem({ item, onDelete }) {
  return (
    <tr className="hover:bg-gray-50 transition">

      {/* Name */}
      <td className="py-4 px-4 font-medium text-gray-800">
        <div className="flex items-center gap-3">
          <span className="text-xl">{item.icon}</span>
          {item.name}
        </div>
      </td>

      {/* Amount */}
      <td className="py-4 px-4 font-semibold text-indigo-600">
        ₹{item.cost}
      </td>

      {/* Date */}
      <td className="py-4 px-4 text-gray-500">
        {new Date(item.created_at).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </td>

      {/* Action */}
      <td className="py-4 px-4">
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 rounded-lg hover:bg-red-50 transition"
        >
          <Trash size={18} className="text-red-500" />
        </button>
      </td>

    </tr>
  );
}
