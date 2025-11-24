import { GateRow } from "@/types/gate"

interface Response {
  data: {
    total_pages: number
    current_page: number
    count: number
    rows: {
      rows: GateRow[]
    }
  }
}

export const getAllLalin = async (
  tanggal: string,
  page: number = 1,
  limit: number = 50
) => {
  const params = new URLSearchParams()

  if (tanggal) params.append("tanggal", tanggal)
  if (page) params.append("page", page.toString())
  if (limit) params.append("limit", limit.toString())

  const url = `http://localhost:8080/api/lalins?${params.toString()}`

  const res = await fetch(url, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })

  if (!res.ok) {
    throw new Error("Gagal mengambil data lalin")
  }

  return res.json()
}

const hasValue = (v: number | null | undefined) => v != null && v !== 0

const E_TOLL_FIELDS = [
  "eBca",
  "eBni",
  "eBri",
  "eDKI",
  "eMandiri",
  "eMega",
  "eNobu",
] as const

const KTP_FIELDS = ["DinasKary", "DinasMitra", "DinasOpr"] as const

export const getMetodePembayaran = (row: GateRow) => {
  if (KTP_FIELDS.some((key) => hasValue(row[key]))) {
    return "KTP"
  }
  if (E_TOLL_FIELDS.some((key) => hasValue(row[key]))) {
    return "E-Toll"
  }
  if (hasValue(row.eFlo)) {
    return "Flo"
  }
  if (hasValue(row.Tunai)) {
    return "Tunai"
  }

  return ""
}

export const getRowTotal = (row: GateRow): number => {
  return (
    row.Tunai +
    row.DinasOpr +
    row.DinasMitra +
    row.DinasKary +
    row.eMandiri +
    row.eBri +
    row.eBni +
    row.eBca +
    row.eNobu +
    row.eDKI +
    row.eMega +
    row.eFlo
  )
}
