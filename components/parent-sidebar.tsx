"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, BookOpen, Calendar, DollarSign, Megaphone } from "lucide-react"
import { cn } from "@/lib/utils"
import { GraduationCap } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/parent", icon: LayoutDashboard },
  { name: "My Children", href: "/parent/children", icon: Users },
  { name: "Grades", href: "/parent/grades", icon: BookOpen },
  { name: "Attendance", href: "/parent/attendance", icon: Calendar },
  { name: "Fees", href: "/parent/fees", icon: DollarSign },
  { name: "Announcements", href: "/parent/announcements", icon: Megaphone },
]

export function ParentSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <GraduationCap className="h-8 w-8 text-purple-600" />
        <span className="ml-2 text-lg font-semibold text-gray-900">Parent Portal</span>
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
                isActive ? "bg-purple-50 text-purple-600" : "text-gray-700 hover:bg-gray-100",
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
