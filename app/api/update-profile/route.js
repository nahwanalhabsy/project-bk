import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"
import bcrypt from "bcryptjs"
import connection from "@/lib/database"

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
    }

    const body = await req.json()
    const { username, password } = body
    const email = session.user.email

    // ✅ Update username
    await connection.query(
      "UPDATE users SET username = ? WHERE email = ?",
      [username, email]
    )

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10)
      await connection.query(
        "UPDATE users SET password = ? WHERE email = ?",
        [hashedPassword, email]
      )
    }

    return new Response(JSON.stringify({ message: "Updated!" }), { status: 200 })

  } catch (err) {
    console.log(err)
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 })
  }
}
