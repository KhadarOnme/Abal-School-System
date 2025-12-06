import type React from "react"
import { serverGet } from "@/lib/api"
import { redirect } from "next/navigation"
import { StudentSidebar } from "@/components/student-sidebar"
import { StudentHeader } from "@/components/student-header"

export default async function StudentLayout({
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
  if (user?.role !== "student") {
    redirect("/")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <StudentSidebar />
      <div className="flex flex-1 flex-col">
        <StudentHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
