"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { API_URL } from "@/lib/api"
import { User } from "@/types/users"
import { getCurrentUser } from "@/lib/auth"

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const router = useRouter()

  useEffect(() => {
    const token = getCurrentUser()

    // 🔐 Auth Guard
    if (!token) {
      router.push("/login")
      return
    }

    const fetchUsers = async () => {
      try {
        const res = await fetch(`${API_URL}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json()
        setUsers(data)
      } catch (err) {
        console.error("Fetch Error:", err)
      }
    }

    fetchUsers()
  }, [router])

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        Users
      </h1>

      {users.map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  )
}