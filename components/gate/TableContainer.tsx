"use client"
import React from "react"

import { IoMdCreate, IoMdEye, IoMdTrash } from "react-icons/io"

interface GateRow {
  id: number
  ruas: string
  gerbang: string
}

interface GateTableProps {
  gateData: GateRow[]
  onEdit?: (id: number) => void
  onView?: (id: number) => void
  onDelete?: (id: number) => void
}

export default function TableContainer({
  gateData,
  onEdit,
  onView,
  onDelete,
}: Readonly<GateTableProps>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse">
        {/* HEADER */}
        <thead className="bg-gray-100 text-gray-600 text-sm">
          <tr>
            <th className="px-4 py-3 font-medium border-b w-12">No.</th>
            <th className="px-4 py-3 font-medium border-b">Ruas</th>
            <th className="px-4 py-3 font-medium border-b">Gerbang</th>
            <th className="px-4 py-3 font-medium border-b w-32">Aksi</th>
          </tr>
        </thead>

        <tbody className="text-sm text-gray-700">
          {gateData.map((row, index) => (
            <tr
              key={row.id + index}
              className="border-b hover:bg-gray-50 transition-colors"
            >
              <td className="px-4 py-3">{index + 1}</td>
              <td className="px-4 py-3">{row.ruas}</td>
              <td className="px-4 py-3">{row.gerbang}</td>

              <td className="px-4 py-3">
                <div className="flex items-center gap-3 text-lg text-gray-600">
                  <button
                    onClick={() => onEdit?.(row.id)}
                    className="hover:text-blue-600 cursor-pointer"
                    title="Edit"
                  >
                    <IoMdCreate />
                  </button>
                  <button
                    onClick={() => onView?.(row.id)}
                    className="hover:text-green-600 cursor-pointer"
                    title="View"
                  >
                    <IoMdEye />
                  </button>
                  <button
                    onClick={() => onDelete?.(row.id)}
                    className="hover:text-red-600 cursor-pointer"
                    title="Delete"
                  >
                    <IoMdTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
