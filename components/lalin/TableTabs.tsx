"use client"

import React from "react"

interface TableTabsProps {
  items: string[]
  active: string
  onChange: (value: string) => void
}

export default function TableTabs({ items, active, onChange }: Readonly<TableTabsProps>) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`rounded-md px-3 py-1 text-xs md:text-sm font-medium transition ${
            active === tab
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
