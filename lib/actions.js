"use server"

import { redirect } from "next/navigation";
import connection from "./database";
import bcrypt from "bcryptjs";

export async function storeUser(formData) {
    const email = formData.get("email")
    const username = formData.get("username")
    const password = bcrypt.hashSync(formData.get("password"))

    await connection.execute( 
        "insert into users (username, email, password) values (?, ?, ?)",
        [username, email, password]
     )

     redirect("/login")
}

export async function getUserByEmail(email) {
    const [user] = await connection.execute(
        "SELECT * FROM users where email = ?",
        [email]
    )
    if(!user.length) return null

    return user[0]
}