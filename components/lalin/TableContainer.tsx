"use client"

import React from "react"
import { GateRow, formatNumber } from "@/types/gate"
import LalinTableRows from "./LalinTableRows"

interface TollTableProps {
  rows: GateRow[]
  page: number
  pageSize: number
}

const dateList = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]

export default function TollTable({ rows, page, pageSize }: Readonly<TollTableProps>) {
  const getTotalSum = (item: GateRow) => {
    const totalEToll =
      item.eMandiri +
      item.eBri +
      item.eBni +
      item.eBca +
      item.eNobu +
      item.eDKI +
      item.eMega +
      item.eFlo
    return totalEToll
  }
  const getGrandTotal = {
    gol1: rows
      .filter((item) => item.Golongan === 1)
      .reduce((acc, gol) => acc + getTotalSum(gol), 0),
    gol2: rows
      .filter((item) => item.Golongan === 2)
      .reduce((acc, gol) => acc + getTotalSum(gol), 0),
    gol3: rows
      .filter((item) => item.Golongan === 3)
      .reduce((acc, gol) => acc + getTotalSum(gol), 0),
    gol4: rows
      .filter((item) => item.Golongan === 4)
      .reduce((acc, gol) => acc + getTotalSum(gol), 0),
    gol5: rows
      .filter((item) => item.Golongan === 5)
      .reduce((acc, gol) => acc + getTotalSum(gol), 0),
  }

  return (
    <div className="overflow-auto">
      <table className="min-w-full text-xs md:text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-3 py-2 text-left">No</th>
            <th className="px-3 py-2 text-left">Ruas</th>
            <th className="px-3 py-2 text-left">Gerbang</th>
            <th className="px-3 py-2 text-left">Gardu</th>
            <th className="px-3 py-2 text-left">Hari</th>
            <th className="px-3 py-2 text-left">Tanggal</th>
            <th className="px-3 py-2 text-left">Metode Pembayaran</th>
            <th className="px-3 py-2 text-right">Gol I</th>
            <th className="px-3 py-2 text-right">Gol II</th>
            <th className="px-3 py-2 text-right">Gol III</th>
            <th className="px-3 py-2 text-right">Gol IV</th>
            <th className="px-3 py-2 text-right">Gol V</th>
            <th className="px-3 py-2 text-right">Total Lalin</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, idx) => (
            <LalinTableRows
              key={row.id}
              row={row}
              index={idx}
              page={page}
              pageSize={pageSize}
            />
          ))}

          <tr className="bg-gray-200 font-bold">
            <td className="px-3 py-2" colSpan={7}>
              Total Lalin Keseluruhan
            </td>
            <td className="px-3 py-2 text-right">{formatNumber(getGrandTotal.gol1)}</td>
            <td className="px-3 py-2 text-right">{formatNumber(getGrandTotal.gol2)}</td>
            <td className="px-3 py-2 text-right">{formatNumber(getGrandTotal.gol3)}</td>
            <td className="px-3 py-2 text-right">{formatNumber(getGrandTotal.gol4)}</td>
            <td className="px-3 py-2 text-right">{formatNumber(getGrandTotal.gol5)}</td>
            <td className="px-3 py-2 text-right">
              {formatNumber(
                getGrandTotal.gol1 +
                  getGrandTotal.gol2 +
                  getGrandTotal.gol3 +
                  getGrandTotal.gol4 +
                  getGrandTotal.gol1
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
