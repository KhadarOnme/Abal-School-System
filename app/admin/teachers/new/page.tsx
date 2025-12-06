import { AddTeacherForm } from "@/components/add-teacher-form"

export default function NewTeacherPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Add New Teacher</h2>
        <p className="text-gray-600">Fill in the teacher information</p>
      </div>

      <AddTeacherForm />
    </div>
  )
}
