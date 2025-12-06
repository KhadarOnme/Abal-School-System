import { serverGet } from "@/lib/api"
import { Card } from "@/components/ui/card"
import { GradesForm } from "@/components/grades-form"

export default async function TeacherGradesPage() {
  // Get current user
  const me = await serverGet("/api/auth/me")
  const user = me?.user

  // Placeholder data until real endpoints exist
  const teacher = null
  const classes = []
  const subjects = []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Manage Grades</h2>
        <p className="text-gray-600">Enter and update student grades</p>
      </div>

      {classes && classes.length > 0 ? (
        <GradesForm classes={classes} subjects={subjects || []} teacherId={teacher?.id || ""} />
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No classes assigned yet. Contact the administrator.</p>
        </Card>
      )}
    </div>
  )
}
