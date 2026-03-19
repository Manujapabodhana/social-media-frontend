"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getToken, removeToken } from "@/utils/token"

export default function Dashboard() {
  const router = useRouter()

  useEffect(() => {
    const token = getToken()
    if (!token) router.push('/login')
  }, [router])

  const handleLogout = () => {
    removeToken()
    router.push('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100">
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md"
        >
          Logout
        </button>
      </div>
    </div>
  )
}