"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { registerAction, loginAction } from "@/app/actions/auth"

interface AuthFormProps {
  mode: "login" | "register"
}

export function AuthForm({ mode }: AuthFormProps) {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(formData: FormData) {
    setError(null)
    setLoading(true)

    try {
      const result = mode === "login" ? await loginAction(formData) : await registerAction(formData)

      if (result.error) {
        setError(result.error)
      } else if (result.success) {
        router.push("/")
        router.refresh()
      }
    } catch (err) {
      setError("Ocurrió un error inesperado")
      console.error("[v0] Form submission error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{mode === "login" ? "Iniciar Sesión" : "Registrarse"}</CardTitle>
        <CardDescription>
          {mode === "login" ? "Ingresa tus credenciales para acceder" : "Crea una cuenta para comenzar"}
        </CardDescription>
      </CardHeader>
      <form action={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {mode === "register" && (
            <div className="space-y-2">
              <Label htmlFor="username">Nombre de usuario</Label>
              <Input id="username" name="username" type="text" required disabled={loading} />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="emailOrUsername">{mode === "login" ? "Email o nombre de usuario" : "Email"}</Label>
            <Input
              id="emailOrUsername"
              name={mode === "login" ? "emailOrUsername" : "email"}
              type={mode === "login" ? "text" : "email"}
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input id="password" name="password" type="password" required minLength={6} disabled={loading} />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Procesando..." : mode === "login" ? "Iniciar Sesión" : "Registrarse"}
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            {mode === "login" ? (
              <>
                ¿No tienes cuenta?{" "}
                <a href="/register" className="text-primary hover:underline">
                  Regístrate
                </a>
              </>
            ) : (
              <>
                ¿Ya tienes cuenta?{" "}
                <a href="/login" className="text-primary hover:underline">
                  Inicia sesión
                </a>
              </>
            )}
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
