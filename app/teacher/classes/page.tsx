import { serverGet } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BookOpen } from "lucide-react"
import Link from "next/link"

export default async function TeacherClassesPage() {
  // Get current user
  const me = await serverGet("/api/auth/me")
  const user = me?.user

  // Placeholder data until real endpoints exist
  const teacher = null
  const classesWithCounts = []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">My Classes</h2>
        <p className="text-gray-600">View and manage your assigned classes</p>
      </div>

      {classesWithCounts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {classesWithCounts.map((classItem) => (
            <Card key={classItem.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                  {classItem.class_name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Grade Level:</span>
                    <span className="font-medium text-gray-900">{classItem.grade_level}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Section:</span>
                    <span className="font-medium text-gray-900">{classItem.section || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Room:</span>
                    <span className="font-medium text-gray-900">{classItem.room_number || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Students:</span>
                    <span className="flex items-center gap-1 font-medium text-gray-900">
                      <Users className="h-4 w-4" />
                      {classItem.studentCount}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Academic Year:</span>
                    <span className="font-medium text-gray-900">{classItem.academic_year}</span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/teacher/classes/${classItem.id}`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No classes assigned yet. Contact the administrator.</p>
        </Card>
      )}
    </div>
  )
}
