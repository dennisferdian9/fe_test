export interface LoginPayload {
  username: string
  password: string
}

export const login = async (payload: LoginPayload) => {
  const res = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    throw new Error("Login gagal")
  }

  return res.json()
}

export const logout = () => {
  document.cookie = "jm_token=; path=/; max-age=0"
}
