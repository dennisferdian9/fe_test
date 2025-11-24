"use client"

import React from "react"

interface DeleteConfirmProps {
  isOpen: boolean
  title: string
  message: string
  onCancel: () => void
  onConfirm: () => void
}

export default function DeleteConfirm({
  isOpen,
  title,
  message,
  onCancel,
  onConfirm,
}: Readonly<DeleteConfirmProps>) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <div className="w-full max-w-sm rounded-xl bg-white shadow-lg">
        <div className="px-5 pt-4 pb-2 text-center">
          <h2 className="text-base font-semibold mb-2">{title}</h2>
          <p className="text-sm text-gray-600">{message}</p>
        </div>

        <div className="px-5 pb-4 pt-3 flex justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded px-4 py-1.5 text-sm font-medium bg-gray-800 text-white hover:bg-gray-900"
          >
            Tidak
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded px-4 py-1.5 text-sm font-medium border border-gray-300 text-gray-800 bg-white hover:bg-gray-50"
          >
            Ya
          </button>
        </div>
      </div>
    </div>
  )
}
