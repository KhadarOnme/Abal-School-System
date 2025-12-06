import type React from "react"
import { serverGet } from "@/lib/api"
import { redirect } from "next/navigation"
import { ParentSidebar } from "@/components/parent-sidebar"
import { ParentHeader } from "@/components/parent-header"

export default async function ParentLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
  if (user?.role !== "parent") {
    redirect("/")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <ParentSidebar />
      <div className="flex flex-1 flex-col">
        <ParentHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
