"use client"

import React, { useState } from "react"

interface PasswordInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
}

import { FiEye, FiEyeOff } from "react-icons/fi"

export default function PasswordInput({
  placeholder = "",
  value,
  onChange,
}: Readonly<PasswordInputProps>) {
  const [show, setShow] = useState(false)

  return (
    <div className="flex items-center gap-2 border border-gray-300 rounded-xl px-3 py-2 bg-white w-full">
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full text-gray-700 placeholder-gray-400 focus:outline-none"
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="text-gray-500 hover:text-gray-700 cursor-pointer"
      >
        {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
      </button>
    </div>
  )
}
