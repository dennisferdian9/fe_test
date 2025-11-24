"use client"

import React, { useState } from "react"
import TextInput from "@/components/common/TextInput"
import PasswordInput from "@/components/common/PasswordInput"

import { login } from "@/services/auth"
import { useAuthStore } from "@/stores/useAuthStore"
import { useRouter } from "next/navigation"

export default function LoginForm() {
  const authStore = useAuthStore()
  const router = useRouter()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)

  const inputUsernameHandler = (text: string) => {
    setUsername(text)
  }
  const inputPasswordHandler = (text: string) => {
    setPassword(text)
  }
  const submitFormHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    try {
      event.preventDefault()
      const response = (await login({ username, password })) as { token: string }
      if (!response.token) {
        setError(true)
        return
      }
      setError(false)
      document.cookie = `jm_token=${response.token}; path=/; max-age=7200`

      authStore.setUser({
        token: response.token,
        username: username,
      })
      router.push("/")
    } catch (error) {
      setError(true)
    }
  }
  return (
    <div className="border border-gray-300 rounded p-8">
      <div>
        <div className="mb-8 text-5xl ">Jasa Marga</div>
        {error && <p className="text-red-800">Wrong Username and Password</p>}
        <form onSubmit={submitFormHandler} className="flex flex-col gap-y-4" action="">
          <div>
            <div className="text-sm">Username:</div>
            <TextInput
              onChange={inputUsernameHandler}
              value={username}
              placeholder="Input username"
            />
          </div>
          <div>
            <div className="text-sm">Password:</div>
            <PasswordInput
              value={password}
              onChange={inputPasswordHandler}
              placeholder="Input Password"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white rounded py-1 font-bold cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}
