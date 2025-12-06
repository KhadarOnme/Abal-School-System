import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="text-xl font-bold text-indigo-900">School Management System</span>
          </div>
          <div className="flex gap-4">
            <Button asChild variant="ghost">
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-6 text-5xl font-bold text-indigo-900">Welcome to School Management System</h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-gray-600">
            A comprehensive platform for managing students, teachers, classes, attendance, grades, and more. Everything
            you need to run your school efficiently.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/auth/signup">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/auth/login">Login</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="mb-12 text-center text-3xl font-bold text-indigo-900">Key Features</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600">
                👥
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Student Management</h3>
              <p className="text-gray-600">
                Manage student records, enrollment, and academic progress all in one place.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600">
                📚
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Attendance Tracking</h3>
              <p className="text-gray-600">Track student attendance with ease and generate detailed reports.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600">
                🎓
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Grade Management</h3>
              <p className="text-gray-600">Record and manage student grades, exams, and academic performance.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600">
                📅
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Timetable Management</h3>
              <p className="text-gray-600">Create and manage class schedules and timetables efficiently.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600">
          <p>&copy; 2025 School Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
