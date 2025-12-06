import { createClient } from "@/lib/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function TeacherTimetablePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get teacher record
  const { data: teacher } = await supabase.from("teachers").select("*").eq("user_id", user?.id).single()

  // Get teacher's timetable
  const { data: timetable } = await supabase
    .from("timetable")
    .select(
      `
      *,
      classes:class_id (
        class_name,
        grade_level
      ),
      subjects:subject_id (
        subject_name
      )
    `,
    )
    .eq("teacher_id", teacher?.id)
    .order("day_of_week")
    .order("start_time")

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  const groupedByDay = days.map((day, index) => ({
    day,
    slots: timetable?.filter((slot) => slot.day_of_week === index) || [],
  }))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">My Timetable</h2>
        <p className="text-gray-600">View your weekly class schedule</p>
      </div>

      {timetable && timetable.length > 0 ? (
        <div className="space-y-4">
          {groupedByDay.map(
            (dayData) =>
              dayData.slots.length > 0 && (
                <Card key={dayData.day}>
                  <CardHeader>
                    <CardTitle>{dayData.day}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {dayData.slots.map((slot) => (
                        <div key={slot.id} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">
                              {slot.subjects?.subject_name || "Unknown Subject"}
                            </p>
                            <p className="text-sm text-gray-600">
                              {slot.classes?.grade_level} - {slot.classes?.class_name}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">
                              {slot.start_time} - {slot.end_time}
                            </p>
                            <p className="text-sm text-gray-600">Room {slot.room_number || "N/A"}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ),
          )}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No timetable entries found. Contact the administrator.</p>
        </Card>
      )}
    </div>
  )
}
