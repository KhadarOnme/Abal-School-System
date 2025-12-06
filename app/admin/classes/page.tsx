import { serverGet } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { ClassesTable } from "@/components/classes-table"

export default async function ClassesPage() {
  const { items: classes = [] } = await serverGet("/api/classes")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Classes</h2>
          <p className="text-gray-600">Manage class records</p>
        </div>
        <Button asChild>
          <Link href="/admin/classes/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Class
          </Link>
        </Button>
      </div>

      <ClassesTable classes={classes || []} />
    </div>
  )
}
