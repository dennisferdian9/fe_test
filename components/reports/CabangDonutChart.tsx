"use client"

import React, { useMemo } from "react"
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts"
import type { GateRow } from "@/types/gate"
import { getRowTotal } from "@/services/lalin"

interface CabangDonutChartProps {
  rows: GateRow[]
}

const COLORS = ["#6366F1", "#EC4899", "#22C55E", "#F97316", "#0EA5E9"]

export default function CabangDonutChart({ rows }: Readonly<CabangDonutChartProps>) {
  const data = useMemo(() => {
    const map = new Map<number, number>()

    rows.forEach((row) => {
      const total = getRowTotal(row)
      map.set(row.IdCabang, (map.get(row.IdCabang) ?? 0) + total)
    })

    return Array.from(map.entries()).map(([id, total]) => ({
      name: `Ruas ${id}`,
      value: total,
    }))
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
