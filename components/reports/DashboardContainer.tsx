import React, { useEffect, useState } from "react"
import { GateRow } from "@/types/gate"
import { getAllLalin } from "@/services/lalin"
import PaymentMethodBarChart from "./PaymentMethodBarChart"
import ShiftDonutChart from "./ShiftDonutChart"
import GerbangBarChart from "./GerbangBarChart"
import CabangDonutChart from "./CabangDonutChart"

export default function DashboardContainer() {
  const [date, setDate] = useState<string>("")
  const [gateData, setGateData] = useState<GateRow[]>([])

  const getData = async () => {
    const response = await getAllLalin(date, 1, 50)
    const gateDatalist = response.data.rows.rows.map((item: GateRow) => ({
      ...item,
    }))
    setGateData(gateDatalist)
    console.log("gateData", gateDatalist)
  }
  useEffect(() => {
    getData()
  }, [date])

  const inputDateHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDate(event.target.value)
  }

  return (
    <div className="mt-8">
      <div>Dashboard</div>
      <div className="mb-10">
        <input type="date" value={date} onChange={inputDateHandler} />
      </div>
      {gateData.length ? (
        <div className="grid grid-cols-2">
          <div>
            <PaymentMethodBarChart rows={gateData} />
          </div>
          <div>
            <ShiftDonutChart rows={gateData} />
          </div>
          <div>
            <GerbangBarChart rows={gateData} />
          </div>
          <div>
            <CabangDonutChart rows={gateData} />
          </div>
        </div>
      ) : (
        <p>Tidak ada Data</p>
      )}
    </div>
  )
}
