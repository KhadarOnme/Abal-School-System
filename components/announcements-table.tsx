"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import Link from "next/link"

type Announcement = {
  id: string
  title: string
  content: string
  target_audience: string
  is_active: boolean
  created_at: string
}

export function AnnouncementsTable({
  announcements,
}: {
  announcements: Announcement[]
}) {
  if (announcements.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">No announcements found. Create your first announcement to get started.</p>
      </Card>
    )
  }

  return (
    <div className="grid gap-4">
      {announcements.map((announcement) => (
        <Card key={announcement.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-xl">{announcement.title}</CardTitle>
                <div className="mt-2 flex gap-2">
                  <span className="inline-flex rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                    {announcement.target_audience}
                  </span>
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                      announcement.is_active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {announcement.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" asChild>
                  <Link href={`/admin/announcements/${announcement.id}`}>
                    <Edit className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">{announcement.content}</p>
            <p className="mt-2 text-xs text-gray-500">
              Posted on {new Date(announcement.created_at).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
