import { serverGet } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default async function ParentGradesPage() {
  // Get current user
  const me = await serverGet("/api/auth/me")
  const user = me?.user

  // Placeholder data until real endpoints exist
  const children = []
  const grades = []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Children's Grades</h2>
        <p className="text-gray-600">View your children's academic performance</p>
      </div>

      {grades && grades.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Grade Records</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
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
                    <TableCell className="font-medium">{grade.students?.full_name || "N/A"}</TableCell>
                    <TableCell>{grade.subjects?.subject_name || "N/A"}</TableCell>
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
          <p className="text-gray-600">No grade records found for your children.</p>
        </Card>
      )}
    </div>
  )
}
