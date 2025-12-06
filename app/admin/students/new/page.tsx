import { AddStudentForm } from "@/components/add-student-form"

export default function NewStudentPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Add New Student</h2>
        <p className="text-gray-600">Fill in the student information</p>
      </div>

      <AddStudentForm />
    </div>
  )
}
