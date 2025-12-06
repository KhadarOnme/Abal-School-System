import type React from "react"
import { serverGet } from "@/lib/api"
import { redirect } from "next/navigation"
import { TeacherSidebar } from "@/components/teacher-sidebar"
import { TeacherHeader } from "@/components/teacher-header"

export default async function TeacherLayout({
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
  if (user?.role !== "teacher") {
    redirect("/")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <TeacherSidebar />
      <div className="flex flex-1 flex-col">
        <TeacherHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
