import { createClient } from "@/lib/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react"

export default async function ParentAttendancePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get parent's children
  const { data: children } = await supabase
    .from("students")
    .select("id, full_name, student_id")
    .eq("parent_id", user?.id)

  // Get attendance for all children
  const childrenIds = children?.map((child) => child.id) || []
  const { data: attendance } = await supabase
    .from("attendance")
    .select(
      `
      *,
      students:student_id (
        full_name,
        student_id
      )
    `,
    )
    .in("student_id", childrenIds)
    .order("date", { ascending: false })
    .limit(50)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "absent":
        return <XCircle className="h-5 w-5 text-red-600" />
      case "late":
        return <Clock className="h-5 w-5 text-orange-600" />
      case "excused":
        return <AlertCircle className="h-5 w-5 text-blue-600" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Children's Attendance</h2>
        <p className="text-gray-600">View your children's attendance records</p>
      </div>

      {attendance && attendance.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendance.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.students?.full_name || "N/A"}</TableCell>
                    <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(record.status)}
                        <span className="capitalize">{record.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>{record.remarks || "-"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No attendance records found for your children.</p>
        </Card>
      )}
    </div>
  )
}
