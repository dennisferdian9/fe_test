"use client"
import TextInput from "@/components/common/TextInput"
import React, { useEffect, useState } from "react"
import { getAllLalin, getMetodePembayaran } from "@/services/lalin"
import TableContainer from "./TableContainer"
import TableTabs from "./TableTabs"
import { GateRow } from "@/types/gate"
import Pagination from "./Pagination"

const TAB_ITEMS = [
  "Total Tunai",
  "Total E-Toll",
  "Total Flo",
  "Total KTP",
  "Total Keseluruhan",
  "Total E-Toll + Tunai + Flo",
]
export default function GateContainer() {
  const [searchText, setSearchText] = useState("")
  const [gateData, setGateData] = useState<GateRow[]>([])
  const [activeTab, setActiveTab] = useState<string>(TAB_ITEMS[0])
  const [page, setPage] = useState<number>(1)
  const [date, setDate] = useState<string>("")
  const [limit, setLimit] = useState<number>(10)
  const [totalPages, setTotalPages] = useState<number>(0)

  const inputSearchTextHandler = (text: string) => {
    setSearchText(text)
  }

  const getData = async () => {
    const response = await getAllLalin(date, page, limit)
    setTotalPages(response.data.total_pages)
    const gateDatalist = response.data.rows.rows.map((item: GateRow) => ({
      ...item,
      method: getMetodePembayaran(item),
    }))
    setGateData(gateDatalist)
    console.log("gateData", gateDatalist)
  }
  useEffect(() => {
    getData()
  }, [date, page, limit])

  const inputDateHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value)
    setDate(event.target.value)
  }

  const submitSearchHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  const changeTabHandler = (item: string) => {
    console.log(item)
    setActiveTab(item)
  }
  const changePageSizeHandler = (val: number) => {
    setLimit(val)
  }
  const changePageHandler = (val: number) => {
    setPage(val)
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-10">
        <form className=" flex mdflex-col gap-6" onSubmit={submitSearchHandler}>
          <TextInput
            placeholder="Search"
            value={searchText}
            onChange={inputSearchTextHandler}
          ></TextInput>
          <input type="date" value={date} onChange={inputDateHandler} />
        </form>
      </div>
      <div>
        <TableTabs items={TAB_ITEMS} active={activeTab} onChange={changeTabHandler} />
      </div>
      <div>
        <TableContainer rows={gateData} page={page} pageSize={gateData.length} />
      </div>
      <div>
        <Pagination
          page={page}
          pageSize={limit}
          totalPages={totalPages}
          onChangePage={changePageHandler}
          onChangePageSize={changePageSizeHandler}
        />
      </div>
    </div>
  )
}
