import { getUserByEmail } from "@/lib/actions"
import { compare } from "bcryptjs"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { use } from "react"

export const authOptions = {
  pages: {
    signIn: "/login",
  },

  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const email = credentials.email
        const password = credentials.password

        const user = await getUserByEmail(email)
        if (!user) return null

        const isValid = await compare(password, user.password)
        if (!isValid) return null

        return {
          id: user.id,
          name: user.username,
          email: user.email,
          username: user.username,
          role: user.role,
        }
      },
    }),
  ],

  

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Saat login pertama kali
      if (user) {
        token.id = user.id
        token.email = user.email
        token.username = user.username
        token.role = user.role
      }

      // Saat session.update() dipanggil
      if (trigger === "update" && session?.username) {
        console.log("🟢 JWT update triggered:", session.username)
        token.username = session.username
      }

      return token
    },

    async session({ session, token }) {
      console.log("🟢 SESSION callback:", token.username)
      session.user.id = token.id
      session.user.email = token.email 
      session.user.username = token.username
      session.user.role = token.role
      return session
    },
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
