import { createClient } from "@/lib/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function ParentChildrenPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Get parent's children
  const { data: children } = await supabase
    .from("students")
    .select(
      `
      *,
      classes:class_id (
        class_name,
        grade_level
      )
    `,
    )
    .eq("parent_id", user?.id)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">My Children</h2>
        <p className="text-gray-600">View your children's information</p>
      </div>

      {children && children.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {children.map((child) => (
            <Card key={child.id}>
              <CardHeader>
                <CardTitle>{child.full_name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Student ID:</span>
                    <span className="font-medium text-gray-900">{child.student_id}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Class:</span>
                    <span className="font-medium text-gray-900">
                      {child.classes ? `${child.classes.grade_level} - ${child.classes.class_name}` : "Not assigned"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium text-gray-900">{child.email || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-medium text-gray-900">{child.phone || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                        child.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {child.status}
                    </span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href={`/parent/children/${child.id}`}>View Full Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No children registered. Contact the administrator.</p>
        </Card>
      )}
    </div>
  )
}
