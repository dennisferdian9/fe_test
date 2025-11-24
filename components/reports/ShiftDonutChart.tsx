"use client"

import React, { useMemo } from "react"
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts"
import type { GateRow } from "@/types/gate"
import { getRowTotal } from "@/services/lalin"

interface ShiftDonutChartProps {
  rows: GateRow[]
}

const COLORS = ["#4F46E5", "#F59E0B", "#10B981"]
export default function ShiftDonutChart({ rows }: Readonly<ShiftDonutChartProps>) {
  const data = useMemo(() => {
    const totals = { 1: 0, 2: 0, 3: 0 }

    rows.forEach((row) => {
      const total = getRowTotal(row)
      if (row.Shift === 1 || row.Shift === 2 || row.Shift === 3) {
        totals[row.Shift] += total
      }
    })

    return [
      { name: "Shift 1", value: totals[1] },
      { name: "Shift 2", value: totals[2] },
      { name: "Shift 3", value: totals[3] },
    ]
  }, [rows])

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="60%"
            outerRadius="80%"
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
