export type PaymentMethod = "E-Toll" | "Tunai" | "Lainnya"

export interface GateRuasTotal {
  ruas: string
  gol1: number
  gol2: number
  gol3: number
  gol4: number
  gol5: number
  total: number
}

export interface GateGrandTotal {
  gol1: number
  gol2: number
  gol3: number
  gol4: number
  gol5: number
  total: number
}

export interface GateRow {
  id: number
  IdCabang: number
  IdGerbang: number
  Tanggal: string
  Shift: number
  IdGardu: number
  Golongan: number
  IdAsalGerbang: number
  Tunai: number
  DinasOpr: number
  DinasMitra: number
  DinasKary: number
  eMandiri: number
  eBri: number
  eBni: number
  eBca: number
  eNobu: number
  eDKI: number
  eMega: number
  eFlo: number
  metode?: string
}
export const formatNumber = (value: number) => value.toLocaleString("id-ID")
