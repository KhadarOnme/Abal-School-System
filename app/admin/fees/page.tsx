import { createClient } from "@/lib/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { FeesTable } from "@/components/fees-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function AdminFeesPage() {
  const supabase = await createClient()

  const { data: fees } = await supabase
    .from("fees")
    .select(
      `
      *,
      students:student_id (
        student_id,
        full_name
      )
    `,
    )
    .order("due_date", { ascending: false })

  // Calculate statistics
  const totalAmount = fees?.reduce((sum, fee) => sum + Number(fee.amount), 0) || 0
  const totalPaid = fees?.reduce((sum, fee) => sum + Number(fee.paid_amount || 0), 0) || 0
  const totalPending = totalAmount - totalPaid

  const pendingCount = fees?.filter((fee) => fee.status === "pending" || fee.status === "overdue").length || 0
  const paidCount = fees?.filter((fee) => fee.status === "paid").length || 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Fee Management</h2>
          <p className="text-gray-600">Manage student fees and payments</p>
        </div>
        <Button asChild>
          <Link href="/admin/fees/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Fee
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
            <CardTitle className="text-sm font-medium text-gray-600">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${totalPaid.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">${totalPending.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Count</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{pendingCount}</div>
          </CardContent>
        </Card>
      </div>

      <FeesTable fees={fees || []} />
    </div>
  )
}
