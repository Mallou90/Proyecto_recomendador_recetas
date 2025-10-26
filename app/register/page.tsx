import { redirect } from "next/navigation"
import { getSession } from "@/lib/session"
import { AuthForm } from "@/components/auth-form"

export default async function RegisterPage() {
  const user = await getSession()

  if (user) {
    redirect("/")
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-muted/30 p-4">
      <AuthForm mode="register" />
    </div>
  )
}
