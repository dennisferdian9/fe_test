interface Gerbang {
  id: number
  IdCabang: number
  NamaGerbang: string
  NamaCabang: string
}

interface Response {
  data: {
    total_pages: number
    current_page: number
    count: number
    rows: {
      rows: {
        id: number
        IdCabang: number
        NamaGerbang: string
        NamaCabang: string
      }[]
    }
  }
}

export const getAllGate = async (query: string) => {
  const queryURL = query.length ? `?NamaGerbang=${query}` : ""
  const res = await fetch("http://localhost:8080/api/gerbangs" + queryURL, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })

  if (!res.ok) {
    throw new Error("Get Data Gagal")
  }

  return (await res.json()) as Response
}

export const addGate = async (payload: Gerbang) => {
  const res = await fetch("http://localhost:8080/api/gerbangs", {
    method: "POST",
    body: JSON.stringify({
      id: payload.id,
      IdCabang: payload.IdCabang,
      NamaGerbang: payload.NamaGerbang,
      NamaCabang: payload.NamaCabang,
    }),
    headers: { "Content-Type": "application/json" },
  })

  console.log(res)
  console.log({
    id: payload.id,
    IdCabang: payload.IdCabang,
    NamaGerbang: payload.NamaGerbang,
    NamaCabang: payload.NamaCabang,
  })

  if (!res.ok) {
    throw new Error("ADD Data Gagal")
  }

  return (await res.json()) as Response
}

export const updateGate = async (payload: Gerbang) => {
  const res = await fetch("http://localhost:8080/api/gerbangs", {
    method: "PUT",
    body: JSON.stringify({
      id: payload.id,
      IdCabang: payload.IdCabang,
      NamaGerbang: payload.NamaGerbang,
      NamaCabang: payload.NamaCabang,
    }),
    headers: { "Content-Type": "application/json" },
  })

  if (!res.ok) {
    throw new Error("ADD Data Gagal")
  }

  return (await res.json()) as Response
}

export const deleteGate = async (payload: { id: number; idCabang: number }) => {
  const res = await fetch("http://localhost:8080/api/gerbangs", {
    method: "DELETE",
    body: JSON.stringify({
      id: payload.id,
      IdCabang: payload.idCabang,
    }),
    headers: { "Content-Type": "application/json" },
  })
  console.log(res)
  console.log(payload)

  if (!res.ok) {
    throw new Error("ADD Data Gagal")
  }

  return (await res.json()) as Response
}
