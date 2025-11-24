"use client"

import React from "react"

interface PaginationProps {
  page: number
  totalPages: number
  pageSize: number
  onChangePage: (page: number) => void
  onChangePageSize: (size: number) => void
}

export default function Pagination({
  page,
  totalPages,
  pageSize,
  onChangePage,
  onChangePageSize,
}: Readonly<PaginationProps>) {
  return (
    <div className="flex flex-col gap-3 border-t border-gray-200 px-4 py-3 text-xs md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2">
        <span>Show</span>
        <select
          value={pageSize}
          onChange={(e) => {
            onChangePageSize(Number(e.target.value))
          }}
          className="rounded-md border border-gray-300 px-2 py-1 text-xs"
        >
          {[5, 10, 25].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <span>entries</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onChangePage(1)}
          className="rounded-md border border-gray-300 px-2 py-1 disabled:opacity-40"
          disabled={page === 1}
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onChangePage(page - 1)}
          className="rounded-md border border-gray-300 px-2 py-1 disabled:opacity-40"
          disabled={page === 1}
        >
          ‹
        </button>
        <span className="px-2">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onChangePage(page + 1)}
          className="rounded-md border border-gray-300 px-2 py-1 disabled:opacity-40"
          disabled={page === totalPages}
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onChangePage(totalPages)}
          className="rounded-md border border-gray-300 px-2 py-1 disabled:opacity-40"
          disabled={page === totalPages}
        >
          »
        </button>
      </div>
    </div>
  )
}
