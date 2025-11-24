import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import NavBar from "@/components/layout/NavBar"

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const token = (await cookies()).get("jm_token")?.value

  if (!token) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen">
      <NavBar />
      <main className="flex-1 p-6 mt-8">{children}</main>
    </div>
  )
}
