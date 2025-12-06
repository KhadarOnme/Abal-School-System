"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, Calendar, BookOpen, Clock, Megaphone } from "lucide-react"
import { cn } from "@/lib/utils"
import { GraduationCap } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/teacher", icon: LayoutDashboard },
  { name: "My Classes", href: "/teacher/classes", icon: BookOpen },
  { name: "Students", href: "/teacher/students", icon: Users },
  { name: "Attendance", href: "/teacher/attendance", icon: Calendar },
  { name: "Grades", href: "/teacher/grades", icon: BookOpen },
  { name: "Timetable", href: "/teacher/timetable", icon: Clock },
  { name: "Announcements", href: "/teacher/announcements", icon: Megaphone },
]

export function TeacherSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <GraduationCap className="h-8 w-8 text-green-600" />
        <span className="ml-2 text-lg font-semibold text-gray-900">Teacher Portal</span>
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
                isActive ? "bg-green-50 text-green-600" : "text-gray-700 hover:bg-gray-100",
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
