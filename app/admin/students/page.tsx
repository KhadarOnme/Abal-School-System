import { createClient } from "@/lib/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { StudentsTable } from "@/components/students-table"

export default async function StudentsPage() {
  const supabase = await createClient()

  const { data: students } = await supabase
    .from("students")
    .select(`
      *,
      classes:class_id (
        class_name,
        grade_level
      )
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Students</h2>
          <p className="text-gray-600">Manage student records</p>
        </div>
        <Button asChild>
          <Link href="/admin/students/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Student
          </Link>
        </Button>
      </div>

      <StudentsTable students={students || []} />
    </div>
  )
}
