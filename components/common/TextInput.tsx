"use client"

import React from "react"

interface TextInputProps {
  children?: React.ReactNode
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  editable?: boolean
}

export default function TextInput({
  children,
  placeholder = "",
  value,
  editable = true,
  onChange,
}: Readonly<TextInputProps>) {
  return (
    <div className="flex items-center gap-2 border border-gray-300 rounded-xl px-3 py-2 bg-white w-full">
      {children}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        disabled={!editable}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full text-gray-700 placeholder-gray-400 focus:outline-none"
      />
    </div>
  )
}
