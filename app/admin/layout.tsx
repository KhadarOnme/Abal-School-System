import type React from "react"
import { serverGet } from "@/lib/api"
import { redirect } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { AdminHeader } from "@/components/admin-header"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Validate JWT via backend
  let user: any | null = null
  try {
    const me = await serverGet("/api/auth/me")
    user = me?.user
  } catch {
    user = null
  }

  if (!user) {
    redirect("/auth/login")
  }
  if (user?.role !== "admin") {
    redirect("/")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex flex-1 flex-col">
        <AdminHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
