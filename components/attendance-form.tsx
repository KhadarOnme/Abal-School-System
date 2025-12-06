"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/client"
import { CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react"

type Class = {
  id: string
  class_name: string
  grade_level: string
}

type Student = {
  id: string
  student_id: string
  full_name: string
}

export function AttendanceForm({ classes, teacherId }: { classes: Class[]; teacherId: string }) {
  const [selectedClass, setSelectedClass] = useState<string>("")
  const [students, setStudents] = useState<Student[]>([])
  const [attendance, setAttendance] = useState<Record<string, string>>({})
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    if (selectedClass) {
      loadStudents()
    }
  }, [selectedClass])

  const loadStudents = async () => {
    const supabase = createClient()
    const { data } = await supabase.from("students").select("id, student_id, full_name").eq("class_id", selectedClass)

    if (data) {
      setStudents(data)
      // Initialize attendance as present for all students
      const initialAttendance: Record<string, string> = {}
      data.forEach((student) => {
        initialAttendance[student.id] = "present"
      })
      setAttendance(initialAttendance)
    }
  }

  const handleSubmit = async () => {
    if (!selectedClass || students.length === 0) {
      setMessage({ type: "error", text: "Please select a class with students" })
      return
    }

    setIsLoading(true)
    setMessage(null)

    const supabase = createClient()

    try {
      // Prepare attendance records
      const records = students.map((student) => ({
        student_id: student.id,
        class_id: selectedClass,
        date,
        status: attendance[student.id] || "present",
        marked_by: teacherId,
      }))

      // Delete existing attendance for this date and class
      await supabase.from("attendance").delete().eq("class_id", selectedClass).eq("date", date)

      // Insert new attendance records
      const { error } = await supabase.from("attendance").insert(records)

      if (error) throw error

      setMessage({ type: "success", text: "Attendance marked successfully!" })
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Failed to mark attendance" })
    } finally {
      setIsLoading(false)
    }
  }

  const statusOptions = [
    { value: "present", label: "Present", icon: CheckCircle, color: "text-green-600" },
    { value: "absent", label: "Absent", icon: XCircle, color: "text-red-600" },
    { value: "late", label: "Late", icon: Clock, color: "text-orange-600" },
    { value: "excused", label: "Excused", icon: AlertCircle, color: "text-blue-600" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Select Class and Date</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((classItem) => (
                    <SelectItem key={classItem.id} value={classItem.id}>
                      {classItem.grade_level} - {classItem.class_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Date</Label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {students.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Mark Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {students.map((student) => (
                <div key={student.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-medium text-gray-900">{student.full_name}</p>
                    <p className="text-sm text-gray-600">{student.student_id}</p>
                  </div>
                  <div className="flex gap-2">
                    {statusOptions.map((option) => {
                      const Icon = option.icon
                      const isSelected = attendance[student.id] === option.value
                      return (
                        <Button
                          key={option.value}
                          type="button"
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setAttendance((prev) => ({
                              ...prev,
                              [student.id]: option.value,
                            }))
                          }
                          className={isSelected ? "" : option.color}
                        >
                          <Icon className="mr-1 h-4 w-4" />
                          {option.label}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {message && (
              <div
                className={`rounded-md p-3 ${
                  message.type === "success" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                }`}
              >
                {message.text}
              </div>
            )}

            <Button onClick={handleSubmit} disabled={isLoading} className="w-full">
              {isLoading ? "Saving..." : "Save Attendance"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
