import { setupDatabase } from "./actions"

export default function SetupPage() {
  async function handleSetup() {
    "use server"
    await setupDatabase()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Database Setup</h1>
          <p className="text-gray-600 mb-4">Diyaarinta Database-ka</p>
          <p className="text-sm text-gray-500">Click the button below to set up your school management database</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h2 className="font-semibold text-blue-900 mb-3">Waxa la abuuri doono:</h2>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>Database tables (students, teachers, classes, etc.)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>Test accounts (admin, teacher, student, parent)</span>
            </li>
          </ul>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <p className="text-amber-800 text-sm font-semibold mb-2">Test Accounts:</p>
          <ul className="space-y-1 text-sm text-amber-700">
            <li>• Admin: admin@school.com / admin123</li>
            <li>• Teacher: teacher@school.com / teacher123</li>
            <li>• Student: student@school.com / student123</li>
            <li>• Parent: parent@school.com / parent123</li>
          </ul>
        </div>

        <form action={handleSetup}>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Bilow Setup (Start Setup)
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href="/" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
            ← Dib u noqo (Back to Home)
          </a>
        </div>
      </div>
    </div>
  )
}
