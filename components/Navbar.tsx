"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Navbar() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // 🔥 simple cookie check
  useEffect(() => {
    const isLogin = localStorage.getItem("isLoggedIn") === "true"
    setIsLoggedIn(isLogin)
  }, [])

  const handleLogout = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      })

      if (res.ok) {
        localStorage.removeItem("isLoggedIn") // 👈 ADD THIS

        setIsLoggedIn(false)
        router.push("/login")
      } else {
        console.error("Logout failed")
      }
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center border-b">
      <h1 className="text-xl font-semibold text-gray-700">
        Dashboard
      </h1>

      {isLoggedIn && (
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg shadow"
        >
          Logout
        </button>
      )}
    </div>
  )
}