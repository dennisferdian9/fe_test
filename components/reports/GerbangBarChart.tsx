"use client"

import React, { useMemo } from "react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import type { GateRow } from "@/types/gate"
import { getRowTotal } from "@/services/lalin"

interface GerbangBarChartProps {
  rows: GateRow[]
}

export default function GerbangBarChart({ rows }: Readonly<GerbangBarChartProps>) {
  const data = useMemo(() => {
    const map = new Map<number, number>()

    rows.forEach((row) => {
      const total = getRowTotal(row)
      map.set(row.IdGerbang, (map.get(row.IdGerbang) ?? 0) + total)
    })

    return Array.from(map.entries()).map(([id, total]) => ({
      name: `Gerbang ${id}`,
      value: total,
    }))
  }, [rows])

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
