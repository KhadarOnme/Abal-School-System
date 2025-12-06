"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

type Class = {
  id: string
  class_name: string
  grade_level: string
  section: string
  room_number: string
  capacity: number
  academic_year: string
  teachers?: {
    full_name: string
  }
}

export function ClassesTable({ classes }: { classes: Class[] }) {
  if (classes.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-600">No classes found. Add your first class to get started.</p>
      </Card>
    )
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Class Name</TableHead>
            <TableHead>Grade Level</TableHead>
            <TableHead>Section</TableHead>
            <TableHead>Teacher</TableHead>
            <TableHead>Room</TableHead>
            <TableHead>Capacity</TableHead>
            <TableHead>Academic Year</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {classes.map((classItem) => (
            <TableRow key={classItem.id}>
              <TableCell className="font-medium">{classItem.class_name}</TableCell>
              <TableCell>{classItem.grade_level}</TableCell>
              <TableCell>{classItem.section || "N/A"}</TableCell>
              <TableCell>{classItem.teachers?.full_name || "Not assigned"}</TableCell>
              <TableCell>{classItem.room_number || "N/A"}</TableCell>
              <TableCell>{classItem.capacity || "N/A"}</TableCell>
              <TableCell>{classItem.academic_year}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/admin/classes/${classItem.id}`}>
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
