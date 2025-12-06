import { createClient } from "@/lib/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default async function StudentGradesPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get student record
  const { data: student } = await supabase.from("students").select("*").eq("user_id", user?.id).single()

  // Get all grades
  const { data: grades } = await supabase
    .from("grades")
    .select(
      `
      *,
      subjects:subject_id (
        subject_name,
        subject_code
      )
    `,
    )
    .eq("student_id", student?.id)
    .order("exam_date", { ascending: false })

  // Calculate overall statistics
  const totalMarks = grades?.reduce((sum, grade) => sum + Number(grade.marks_obtained), 0) || 0
  const totalPossible = grades?.reduce((sum, grade) => sum + Number(grade.total_marks), 0) || 0
  const overallPercentage = totalPossible > 0 ? ((totalMarks / totalPossible) * 100).toFixed(2) : "0"

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">My Grades</h2>
        <p className="text-gray-600">View your academic performance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-gray-600">Total Exams</p>
              <p className="text-2xl font-bold text-gray-900">{grades?.length || 0}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Marks Obtained</p>
              <p className="text-2xl font-bold text-gray-900">
                {totalMarks} / {totalPossible}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Overall Percentage</p>
              <p className="text-2xl font-bold text-gray-900">{overallPercentage}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {grades && grades.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Grade History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Exam Type</TableHead>
                  <TableHead>Exam Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Marks</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {grades.map((grade) => (
                  <TableRow key={grade.id}>
                    <TableCell className="font-medium">{grade.subjects?.subject_name || "N/A"}</TableCell>
                    <TableCell className="capitalize">{grade.exam_type}</TableCell>
                    <TableCell>{grade.exam_name}</TableCell>
                    <TableCell>{grade.exam_date ? new Date(grade.exam_date).toLocaleDateString() : "N/A"}</TableCell>
                    <TableCell>
                      {grade.marks_obtained} / {grade.total_marks}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                          grade.grade === "A+" || grade.grade === "A"
                            ? "bg-green-100 text-green-800"
                            : grade.grade === "B" || grade.grade === "C"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {grade.grade}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No grades recorded yet.</p>
        </Card>
      )}
    </div>
  )
}
