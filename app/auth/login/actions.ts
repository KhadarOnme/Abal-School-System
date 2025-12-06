"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:4000"
  const res = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  })
  const json = await res.json()
  if (!res.ok) {
    return { error: json?.error || "Login failed" }
  }

  const cookieStore = await cookies()
  cookieStore.set("token", json.token, { httpOnly: true, path: "/" })

  const role = json?.user?.role
  if (role === "admin") {
    redirect("/admin")
  } else if (role === "teacher") {
    redirect("/teacher")
  } else if (role === "student") {
    redirect("/student")
  } else if (role === "parent") {
    redirect("/parent")
  } else {
    redirect("/")
  }
}
