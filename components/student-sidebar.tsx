"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, BookOpen, Calendar, Clock, DollarSign, Megaphone } from "lucide-react"
import { cn } from "@/lib/utils"
import { GraduationCap } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/student", icon: LayoutDashboard },
  { name: "My Grades", href: "/student/grades", icon: BookOpen },
  { name: "Attendance", href: "/student/attendance", icon: Calendar },
  { name: "Timetable", href: "/student/timetable", icon: Clock },
  { name: "Fees", href: "/student/fees", icon: DollarSign },
  { name: "Announcements", href: "/student/announcements", icon: Megaphone },
]

export function StudentSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <GraduationCap className="h-8 w-8 text-blue-600" />
        <span className="ml-2 text-lg font-semibold text-gray-900">Student Portal</span>
      </div>
      <nav className="space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
