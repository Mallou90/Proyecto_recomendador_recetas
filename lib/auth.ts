import bcrypt from "bcryptjs"
import { SignJWT, jwtVerify } from "jose"
import { sql } from "./db"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-in-production")

export interface User {
  id: number
  username: string
  email: string
  fecha_registro: Date
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createToken(userId: number): Promise<string> {
  return new SignJWT({ userId }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(JWT_SECRET)
}

export async function verifyToken(token: string): Promise<{ userId: number } | null> {
  try {
    const verified = await jwtVerify(token, JWT_SECRET)
    return verified.payload as { userId: number }
  } catch {
    return null
  }
}

export async function getUserById(id: number): Promise<User | null> {
  const result = await sql`
    SELECT id, username, email, fecha_registro
    FROM usuarios
    WHERE id = ${id}
  `
  return (result[0] as User) || null
}

export async function getUserByEmail(email: string) {
  const result = await sql`
    SELECT id, username, email, password_hash, fecha_registro
    FROM usuarios
    WHERE email = ${email}
  `
  return result[0] || null
}

export async function getUserByUsername(username: string) {
  const result = await sql`
    SELECT id, username, email, password_hash, fecha_registro
    FROM usuarios
    WHERE username = ${username}
  `
  return result[0] || null
}

export async function createUser(username: string, email: string, password: string): Promise<User> {
  const passwordHash = await hashPassword(password)

  const result = await sql`
    INSERT INTO usuarios (username, email, password_hash)
    VALUES (${username}, ${email}, ${passwordHash})
    RETURNING id, username, email, fecha_registro
  `

  return result[0] as User
}
