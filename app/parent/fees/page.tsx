import { createClient } from "@/lib/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default async function ParentFeesPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get parent's children
  const { data: children } = await supabase
    .from("students")
    .select("id, full_name, student_id")
    .eq("parent_id", user?.id)

  // Get fees for all children
  const childrenIds = children?.map((child) => child.id) || []
  const { data: fees } = await supabase
    .from("fees")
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
    .order("due_date")

  // Calculate totals
  const totalAmount = fees?.reduce((sum, fee) => sum + Number(fee.amount), 0) || 0
  const totalPaid = fees?.reduce((sum, fee) => sum + Number(fee.paid_amount || 0), 0) || 0
  const totalPending = totalAmount - totalPaid

  const pendingFees = fees?.filter((fee) => fee.status === "pending" || fee.status === "overdue") || []
  const paidFees = fees?.filter((fee) => fee.status === "paid") || []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Children's Fees</h2>
        <p className="text-gray-600">View fee payment status for your children</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">${totalAmount.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${totalPaid.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">${totalPending.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      {pendingFees.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingFees.map((fee) => (
                  <TableRow key={fee.id}>
                    <TableCell className="font-medium">{fee.students?.full_name || "N/A"}</TableCell>
                    <TableCell className="capitalize">{fee.fee_type}</TableCell>
                    <TableCell>${Number(fee.amount).toFixed(2)}</TableCell>
                    <TableCell>{new Date(fee.due_date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                          fee.status === "overdue"
                            ? "bg-red-100 text-red-800"
                            : fee.status === "pending"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {fee.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {paidFees.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Date</TableHead>
                  <TableHead>Payment Method</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paidFees.map((fee) => (
                  <TableRow key={fee.id}>
                    <TableCell className="font-medium">{fee.students?.full_name || "N/A"}</TableCell>
                    <TableCell className="capitalize">{fee.fee_type}</TableCell>
                    <TableCell>${Number(fee.amount).toFixed(2)}</TableCell>
                    <TableCell>{fee.payment_date ? new Date(fee.payment_date).toLocaleDateString() : "N/A"}</TableCell>
                    <TableCell className="capitalize">{fee.payment_method || "N/A"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {fees && fees.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No fee records found for your children.</p>
        </Card>
      )}
    </div>
  )
}
