import { serverGet } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Calendar, CheckCircle } from "lucide-react"

export default async function TeacherDashboard() {
  // Get current user
  const me = await serverGet("/api/auth/me")
  const user = me?.user

  // Placeholder data until real endpoints exist
  const teacher = null
  const classes = []
  const studentsCount = 0
  const attendanceCount = 0

  const stats = [
    {
      title: "My Classes",
      value: classes?.length || 0,
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Students",
      value: studentsCount || 0,
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Today's Attendance",
      value: attendanceCount || 0,
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Pending Tasks",
      value: 0,
      icon: CheckCircle,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Welcome back, {teacher?.full_name}!</h2>
        <p className="text-gray-600">Here's what's happening with your classes today</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
              <div className={`rounded-full p-2 ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My Classes</CardTitle>
          </CardHeader>
          <CardContent>
            {classes && classes.length > 0 ? (
              <div className="space-y-2">
                {classes.map((classItem) => (
                  <div key={classItem.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="font-medium text-gray-900">{classItem.class_name}</p>
                      <p className="text-sm text-gray-600">
                        {classItem.grade_level} - {classItem.section || "No section"}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500">Room {classItem.room_number || "N/A"}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">No classes assigned yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-gray-600">Use the sidebar to navigate to different sections</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
