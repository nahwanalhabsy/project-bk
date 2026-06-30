"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const { data: session, update } = useSession()
  const router = useRouter()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  // Set value input dari session
  useEffect(() => {
    if (session?.user?.username) {
      setUsername(session.user.username)
    }
  }, [session])

  async function handleSubmit(e) {
    e.preventDefault()

    const res = await fetch("/api/update-profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error || "Gagal update!")
      return
    }

    // Update session client-side tanpa reload
    await update({ username })

    alert("Profile berhasil diperbarui!")

    router.push("/dashboard")
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
      <h1 className="text-xl font-bold">Edit Profile</h1>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="border p-3 rounded bg-white text-black"
        placeholder="Username baru"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-3 rounded bg-white text-black"
        placeholder="Password baru (opsional)"
      />

      <button
        type="submit"
        className="bg-red-600 text-white p-3 rounded hover:bg-red-700"
      >
        Simpan Perubahan
      </button>
    </form>
  )
}
