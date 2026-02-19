"use client";

import { Trash } from "lucide-react";

export default function ExpenseItem({ item, onDelete, isCard }) {
  return isCard ? (
    // Card view for mobile
    <div className="flex justify-between items-start gap-4 p-3 bg-white rounded-xl shadow">
      {/* Left side: Image + Name + Note + Date */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 object-cover rounded-full"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-400">
              {item.icon || "💰"}
            </div>
          )}
          <div>
            <div className="flex items-center gap-1 font-medium text-gray-800">
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </div>
            {item.note && <p className="text-sm text-gray-500">{item.note}</p>}
          </div>
        </div>

        {/* Date at bottom-left */}
        <span className="text-gray-400 text-sm">
          {new Date(item.created_at).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>

      {/* Right side: Amount + Delete button */}
      <div className="flex flex-col items-end gap-2">
        <span className="font-semibold text-indigo-600 text-lg">₹{item.cost}</span>
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 rounded-lg hover:bg-red-50 transition"
        >
          <Trash size={18} className="text-red-500" />
        </button>
      </div>
    </div>
  ) : (
    // Table row for md+ (unchanged)
    <tr className="hover:bg-gray-50 transition">
      <td className="py-4 px-4 font-medium text-gray-800">
        <div className="flex items-center gap-3">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 object-cover rounded-full"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-400">
              {item.icon || "💰"}
            </div>
          )}
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xl">{item.icon}</span>
              <span>{item.name}</span>
            </div>
            {item.note && <p className="text-sm text-gray-400">{item.note}</p>}
          </div>
        </div>
      </td>
      <td className="py-4 px-4 font-semibold text-indigo-600">₹{item.cost}</td>
      <td className="py-4 px-4 text-gray-500">
        {new Date(item.created_at).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </td>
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