"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/client"

type Class = {
  id: string
  class_name: string
  grade_level: string
}

type Subject = {
  id: string
  subject_name: string
  subject_code: string
}

type Student = {
  id: string
  student_id: string
  full_name: string
}

export function GradesForm({
  classes,
  subjects,
  teacherId,
}: {
  classes: Class[]
  subjects: Subject[]
  teacherId: string
}) {
  const [selectedClass, setSelectedClass] = useState<string>("")
  const [selectedSubject, setSelectedSubject] = useState<string>("")
  const [examType, setExamType] = useState<string>("midterm")
  const [examName, setExamName] = useState<string>("")
  const [examDate, setExamDate] = useState(new Date().toISOString().split("T")[0])
  const [totalMarks, setTotalMarks] = useState<string>("100")
  const [students, setStudents] = useState<Student[]>([])
  const [grades, setGrades] = useState<Record<string, string>>({})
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
      setGrades({})
    }
  }

  const handleSubmit = async () => {
    if (!selectedClass || !selectedSubject || !examName || students.length === 0) {
      setMessage({ type: "error", text: "Please fill all required fields and select a class with students" })
      return
    }

    setIsLoading(true)
    setMessage(null)

    const supabase = createClient()

    try {
      const records = students
        .filter((student) => grades[student.id])
        .map((student) => {
          const marksObtained = Number.parseFloat(grades[student.id])
          const total = Number.parseFloat(totalMarks)
          const percentage = (marksObtained / total) * 100
          let grade = "F"

          if (percentage >= 90) grade = "A+"
          else if (percentage >= 80) grade = "A"
          else if (percentage >= 70) grade = "B"
          else if (percentage >= 60) grade = "C"
          else if (percentage >= 50) grade = "D"

          return {
            student_id: student.id,
            subject_id: selectedSubject,
            class_id: selectedClass,
            exam_type: examType,
            exam_name: examName,
            marks_obtained: marksObtained,
            total_marks: total,
            grade,
            exam_date: examDate,
            teacher_id: teacherId,
          }
        })

      const { error } = await supabase.from("grades").insert(records)

      if (error) throw error

      setMessage({ type: "success", text: "Grades saved successfully!" })
      setGrades({})
      setExamName("")
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Failed to save grades" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Exam Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Class *</Label>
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
              <Label>Subject *</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.subject_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Exam Type *</Label>
              <Select value={examType} onValueChange={setExamType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="midterm">Midterm</SelectItem>
                  <SelectItem value="final">Final</SelectItem>
                  <SelectItem value="quiz">Quiz</SelectItem>
                  <SelectItem value="assignment">Assignment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Exam Name *</Label>
              <Input
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="e.g., Midterm Exam 2025"
              />
            </div>

            <div className="space-y-2">
              <Label>Exam Date *</Label>
              <Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label>Total Marks *</Label>
              <Input
                type="number"
                value={totalMarks}
                onChange={(e) => setTotalMarks(e.target.value)}
                placeholder="100"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {students.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Enter Grades</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {students.map((student) => (
                <div key={student.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{student.full_name}</p>
                    <p className="text-sm text-gray-600">{student.student_id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max={totalMarks}
                      value={grades[student.id] || ""}
                      onChange={(e) =>
                        setGrades((prev) => ({
                          ...prev,
                          [student.id]: e.target.value,
                        }))
                      }
                      placeholder="Marks"
                      className="w-24"
                    />
                    <span className="text-sm text-gray-600">/ {totalMarks}</span>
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
              {isLoading ? "Saving..." : "Save Grades"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
