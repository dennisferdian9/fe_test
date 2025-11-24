"use client"
import TextInput from "@/components/common/TextInput"
import React, { useEffect, useState } from "react"
import TableContainer from "./TableContainer"
import { addGate, deleteGate, getAllGate, updateGate } from "@/services/gate"
import GateModal from "./GateModal"
import DeleteConfirm from "./DeleteConfirm"

interface GateRow {
  id: number
  ruas: string
  gerbang: string
  idRuas: number
}

export default function GateContainer() {
  const [searchText, setSearchText] = useState("")
  const [gateData, setGateData] = useState<GateRow[]>([])
  const [modal, setModal] = useState<"" | "detail" | "modify" | "add" | "delete">("")
  const [modalIndex, setModalIndex] = useState<number | null>(null)
  const [total, setTotal] = useState<number>(0)
  const [refresh, setRefresh] = useState<number>(0)

  const inputSearchTextHandler = (text: string) => setSearchText(text)

  const getData = async () => {
    const response = await getAllGate(searchText)
    const gateDatalist = response.data.rows.rows.map((item) => ({
      id: item.id,
      ruas: item.NamaCabang,
      idRuas: item.IdCabang,
      gerbang: item.NamaGerbang,
    }))
    setGateData(gateDatalist)
    setTotal(response.data.count)
  }

  useEffect(() => {
    getData()
  }, [refresh])

  const submitSearchHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log("search", searchText)
  }

  const deleteGateHandler = (id: number) => {
    setModal("delete")
    setModalIndex(id)
  }

  const updateGateHandler = (id: number) => {
    setModal("modify")
    setModalIndex(id)
    console.log("edit id:", id)
  }

  const openDetailGateHandler = (id: number) => {
    setModal("detail")
    setModalIndex(id)
    console.log("view id:", id)
  }

  const closeModalHandler = () => {
    setModal("")
    setModalIndex(null)
  }

  const confirmDeleteGateHandler = async () => {
    if (!selectedGate) return

    await deleteGate({
      id: selectedGate.id,
      idCabang: selectedGate.idRuas,
    })
    closeModalHandler()
    setRefresh(refresh + 1)
  }

  const selectedGate =
    modalIndex !== null ? gateData.find((g) => g.id === modalIndex) : null

  const submitGateHandler = async ({
    ruas,
    gerbang,
  }: {
    ruas: string
    gerbang: string
  }) => {
    console.log("submit edit id:", modalIndex)
    if (modal === "add") {
      await addGate({
        id: total + 1,
        IdCabang: 16,
        NamaCabang: ruas,
        NamaGerbang: gerbang,
      })
    } else if (modal === "modify" && selectedGate) {
      await updateGate({
        id: selectedGate.id,
        IdCabang: selectedGate.idRuas,
        NamaCabang: ruas,
        NamaGerbang: gerbang,
      })
    }
    setRefresh(refresh + 1)
    closeModalHandler()
  }

  return (
    <div className="mt-8">
      <GateModal
        title="Gerbang"
        isOpen={modal.length > 0 && modal !== "delete"}
        onClose={closeModalHandler}
        editable={["modify", "add"].includes(modal)}
        onSubmit={submitGateHandler}
        initialValue={
          selectedGate ? { ruas: selectedGate.ruas, gerbang: selectedGate.gerbang } : null
        }
        submitLabel="Submit"
      />

      <DeleteConfirm
        isOpen={modal === "delete"}
        message="Apakah Anda yakin ingin menghapus data Ruas 1?"
        title="Konfirmasi Hapus Ruas"
        onCancel={closeModalHandler}
        onConfirm={confirmDeleteGateHandler}
      />

      <div className="flex items-center justify-between mb-6">
        <form className="w-52" onSubmit={submitSearchHandler}>
          <TextInput
            placeholder="Search"
            value={searchText}
            onChange={inputSearchTextHandler}
          />
        </form>

        <button
          type="button"
          onClick={() => setModal("add")}
          className="bg-green-600 px-4 py-2 rounded text-white"
        >
          Tambah
        </button>
      </div>

      <TableContainer
        gateData={gateData}
        onDelete={deleteGateHandler}
        onEdit={updateGateHandler}
        onView={openDetailGateHandler}
      />
    </div>
  )
}
