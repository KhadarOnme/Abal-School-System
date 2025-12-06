import { serverGet } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function ParentDashboard() {
  // Current user
  const me = await serverGet("/api/auth/me")
  const user = me?.user

  // Parent's children (placeholder until backend endpoints are added)
  const { items: children = [] } = await serverGet("/api/children?scope=parent")

  // Placeholder statistics; update once real endpoints exist
  const childrenIds = children.map((c: any) => c.id)
  const totalGrades = 0
  const attendanceData: any[] = []
  const feesData: any[] = []

  const totalDays = attendanceData?.length || 0
  const presentDays = attendanceData?.filter((a) => a.status === "present").length || 0
  const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : "0"

  const totalFees = feesData?.reduce((sum, fee) => sum + Number(fee.amount), 0) || 0
  const paidFees = feesData?.reduce((sum, fee) => sum + Number(fee.paid_amount || 0), 0) || 0
  const pendingFees = totalFees - paidFees

  const stats = [
    {
      title: "My Children",
      value: children?.length || 0,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Total Grades",
      value: totalGrades || 0,
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Avg Attendance",
      value: `${attendancePercentage}%`,
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Pending Fees",
      value: `$${pendingFees.toFixed(2)}`,
      icon: DollarSign,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Welcome to Parent Portal</h2>
        <p className="text-gray-600">Monitor your children's academic progress</p>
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

      <Card>
        <CardHeader>
          <CardTitle>My Children</CardTitle>
        </CardHeader>
        <CardContent>
          {children && children.length > 0 ? (
            <div className="space-y-3">
              {children.map((child) => (
                <div key={child.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{child.full_name}</p>
                    <p className="text-sm text-gray-600">
                      {child.student_id} •{" "}
                      {child.classes ? `${child.classes.grade_level} - ${child.classes.class_name}` : "No class"}
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/parent/children/${child.id}`}>View Details</Link>
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">No children registered. Contact the administrator.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
