import { createClient } from "@/lib/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { TeachersTable } from "@/components/teachers-table"

export default async function TeachersPage() {
  const supabase = await createClient()

  const { data: teachers } = await supabase.from("teachers").select("*").order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Teachers</h2>
          <p className="text-gray-600">Manage teacher records</p>
        </div>
        <Button asChild>
          <Link href="/admin/teachers/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Teacher
          </Link>
        </Button>
      </div>

      <TeachersTable teachers={teachers || []} />
    </div>
  )
}
