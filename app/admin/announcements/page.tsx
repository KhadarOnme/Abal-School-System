import { serverGet } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { AnnouncementsTable } from "@/components/announcements-table"

export default async function AnnouncementsPage() {
  const { items: announcements = [] } = await serverGet("/api/announcements")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Announcements</h2>
          <p className="text-gray-600">Manage school announcements</p>
        </div>
        <Button asChild>
          <Link href="/admin/announcements/new">
            <Plus className="mr-2 h-4 w-4" />
            New Announcement
          </Link>
        </Button>
      </div>

      <AnnouncementsTable announcements={announcements} />
    </div>
  )
}
