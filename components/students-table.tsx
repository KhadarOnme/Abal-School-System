"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

type Student = {
  id: string
  student_id: string
  full_name: string
  email: string
  phone: string
  status: string
  classes?: {
    class_name: string
    grade_level: string
  }
}

export function StudentsTable({ students }: { students: Student[] }) {
  if (students.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">No students found. Add your first student to get started.</p>
      </Card>
    )
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Class</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">{student.student_id}</TableCell>
              <TableCell>{student.full_name}</TableCell>
              <TableCell>{student.email || "N/A"}</TableCell>
              <TableCell>{student.phone || "N/A"}</TableCell>
              <TableCell>
                {student.classes ? `${student.classes.grade_level} - ${student.classes.class_name}` : "Not assigned"}
              </TableCell>
              <TableCell>
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                    student.status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {student.status}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/admin/students/${student.id}`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
