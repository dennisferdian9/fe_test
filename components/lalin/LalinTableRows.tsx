// components/toll/TollTableRow.tsx
"use client"

import React from "react"
import type { GateRow } from "@/types/gate"
import { formatNumber } from "@/types/gate"

interface LalinTableRowsProps {
  row: GateRow
  index: number
  page: number
  pageSize: number
}

export default function LalinTableRows({
  row,
  index,
  page,
  pageSize,
}: Readonly<LalinTableRowsProps>) {
  const getETollTotal = (item: GateRow) =>
    item.eMandiri +
    item.eBri +
    item.eBni +
    item.eBca +
    item.eNobu +
    item.eDKI +
    item.eMega +
    item.eFlo

  const getTotalTransaksi = (item: GateRow) => item.Tunai + getETollTotal(item)

  const formatDate = (tanggal: string) => {
    const d = new Date(tanggal)
    return `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`
  }

  const dayIdx = new Date(row.Tanggal).getDay()

  const transaksi = getTotalTransaksi(row)

  const gol = {
    1: row.Golongan === 1 ? transaksi : 0,
    2: row.Golongan === 2 ? transaksi : 0,
    3: row.Golongan === 3 ? transaksi : 0,
    4: row.Golongan === 4 ? transaksi : 0,
    5: row.Golongan === 5 ? transaksi : 0,
  }

  const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]

  return (
    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
      <td className="px-3 py-2">{(page - 1) * pageSize + index + 1}</td>
      <td className="px-3 py-2">Ruas {row.IdCabang}</td>
      <td className="px-3 py-2">Gerbang {row.IdGerbang}</td>
      <td className="px-3 py-2">{row.IdGardu}</td>
      <td className="px-3 py-2">{dayNames[dayIdx]}</td>
      <td className="px-3 py-2">{formatDate(row.Tanggal)}</td>
      <td className="px-3 py-2">{row.metode}</td>

      <td className="px-3 py-2 text-right">{formatNumber(gol[1])}</td>
      <td className="px-3 py-2 text-right">{formatNumber(gol[2])}</td>
      <td className="px-3 py-2 text-right">{formatNumber(gol[3])}</td>
      <td className="px-3 py-2 text-right">{formatNumber(gol[4])}</td>
      <td className="px-3 py-2 text-right">{formatNumber(gol[5])}</td>

      <td className="px-3 py-2 text-right">{formatNumber(transaksi)}</td>
    </tr>
  )
}
