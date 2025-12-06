import { AddFeeForm } from "@/components/add-fee-form"
import { createClient } from "@/lib/server"

export default async function NewFeePage() {
  const supabase = await createClient()

  // Get all students
  const { data: students } = await supabase.from("students").select("id, student_id, full_name").order("full_name")

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Add New Fee</h2>
        <p className="text-gray-600">Create a new fee record for a student</p>
      </div>

      <AddFeeForm students={students || []} />
    </div>
  )
}
