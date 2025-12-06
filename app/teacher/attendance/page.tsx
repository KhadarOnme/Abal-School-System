import { createClient } from "@/lib/server"
import { Card } from "@/components/ui/card"
import { AttendanceForm } from "@/components/attendance-form"

export default async function TeacherAttendancePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get teacher record
  const { data: teacher } = await supabase.from("teachers").select("*").eq("user_id", user?.id).single()

  // Get teacher's classes
  const { data: classes } = await supabase.from("classes").select("*").eq("teacher_id", teacher?.id)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Mark Attendance</h2>
        <p className="text-gray-600">Record student attendance for your classes</p>
      </div>

      {classes && classes.length > 0 ? (
        <AttendanceForm classes={classes} teacherId={teacher?.id || ""} />
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No classes assigned yet. Contact the administrator.</p>
        </Card>
      )}
    </div>
  )
}
