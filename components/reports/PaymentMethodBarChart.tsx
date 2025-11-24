"use client"

import React, { useMemo } from "react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import type { GateRow } from "@/types/gate"

interface PaymentMethodBarChartProps {
  rows: GateRow[]
}

export default function PaymentMethodBarChart({
  rows,
}: Readonly<PaymentMethodBarChartProps>) {
  const data = useMemo(() => {
    const totals = {
      BCA: 0,
      BRI: 0,
      BNI: 0,
      DKI: 0,
      Mandiri: 0,
      Mega: 0,
      Flo: 0,
      KTP: 0,
    }

    rows.forEach((row) => {
      totals.BCA += row.eBca ?? 0
      totals.BRI += row.eBri ?? 0
      totals.BNI += row.eBni ?? 0
      totals.DKI += row.eDKI ?? 0
      totals.Mandiri += row.eMandiri ?? 0
      totals.Mega += row.eMega ?? 0
      totals.Flo += row.eFlo ?? 0
      totals.KTP += (row.DinasKary ?? 0) + (row.DinasMitra ?? 0) + (row.DinasOpr ?? 0)
    })

    return Object.entries(totals).map(([name, value]) => ({
      name,
      value,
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
