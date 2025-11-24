"use client"

import React, { useState, useEffect } from "react"
import TextInput from "../common/TextInput"

interface GateModalProps {
  title: string
  isOpen: boolean
  onClose: () => void
  onSubmit?: (data: { ruas: string; gerbang: string }) => void
  editable?: boolean
  submitLabel?: string
  initialValue: {
    ruas: string
    gerbang: string
  } | null
}

export default function GateModal({
  title,
  isOpen,
  onClose,
  onSubmit,
  editable = false,
  submitLabel = "Simpan",
  initialValue,
}: Readonly<GateModalProps>) {
  const [ruas, setRuas] = useState("")
  const [gerbang, setGerbang] = useState("")

  // Apply default value setiap modal dibuka
  useEffect(() => {
    if (isOpen) {
      setRuas(initialValue?.ruas ?? "")
      setGerbang(initialValue?.gerbang ?? "")
    }
  }, [isOpen, initialValue])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (editable && onSubmit) {
      onSubmit({ ruas, gerbang })
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <div className="w-full max-w-md rounded-xl bg-white shadow-lg">
        {/* Header */}
        <div className="border-b px-5 py-3 text-center">
          <h2 className="text-base font-semibold">{title}</h2>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-x-2 text-sm">
            <div>
              <div className="block mb-1 font-medium">
                Ruas<span className="text-red-500">*</span>
              </div>
              <TextInput
                placeholder="Input ruas"
                value={ruas}
                onChange={(val) => setRuas(val)}
                editable={editable}
              />
            </div>

            <div>
              <div className="block mb-1 font-medium">
                Gerbang<span className="text-red-500">*</span>
              </div>
              <TextInput
                placeholder="Input gerbang"
                value={gerbang}
                onChange={(val) => setGerbang(val)}
                editable={editable}
              />
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 border border-gray-300"
            >
              Tutup
            </button>

            {editable && (
              <button
                type="submit"
                className="rounded bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 border border-blue-600"
              >
                {submitLabel}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
