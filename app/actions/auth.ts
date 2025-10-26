"use server"

import { redirect } from "next/navigation"
import { createUser, getUserByEmail, getUserByUsername, verifyPassword, createToken } from "@/lib/auth"
import { setSession, clearSession } from "@/lib/session"

export async function registerAction(formData: FormData) {
  const username = formData.get("username") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!username || !email || !password) {
    return { error: "Todos los campos son requeridos" }
  }

  if (password.length < 6) {
    return { error: "La contraseña debe tener al menos 6 caracteres" }
  }

  try {
    // Check if user already exists
    const existingUserByEmail = await getUserByEmail(email)
    if (existingUserByEmail) {
      return { error: "El email ya está registrado" }
    }

    const existingUserByUsername = await getUserByUsername(username)
    if (existingUserByUsername) {
      return { error: "El nombre de usuario ya está en uso" }
    }

    // Create user
    const user = await createUser(username, email, password)

    // Create token and set session
    const token = await createToken(user.id)
    await setSession(token)

    return { success: true }
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return { error: "Error al registrar usuario" }
  }
}

export async function loginAction(formData: FormData) {
  const emailOrUsername = formData.get("emailOrUsername") as string
  const password = formData.get("password") as string

  if (!emailOrUsername || !password) {
    return { error: "Todos los campos son requeridos" }
  }

  try {
    // Try to find user by email or username
    let user = await getUserByEmail(emailOrUsername)
    if (!user) {
      user = await getUserByUsername(emailOrUsername)
    }

    if (!user) {
      return { error: "Credenciales inválidas" }
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password_hash)
    if (!isValidPassword) {
      return { error: "Credenciales inválidas" }
    }

    // Create token and set session
    const token = await createToken(user.id)
    await setSession(token)

    return { success: true }
  } catch (error) {
    console.error("[v0] Login error:", error)
    return { error: "Error al iniciar sesión" }
  }
}

export async function logoutAction() {
  await clearSession()
  redirect("/login")
}
