export default function SetupSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Database Setup Complete!</h1>
          <p className="text-gray-600">Your school management system is ready to use</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h2 className="font-semibold text-blue-900 mb-3">Test Accounts:</h2>
          <div className="space-y-2 text-left text-sm">
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-900">Admin:</strong>
              <br />
              <span className="text-gray-600">admin@school.com / admin123</span>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-900">Teacher:</strong>
              <br />
              <span className="text-gray-600">teacher@school.com / teacher123</span>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-900">Student:</strong>
              <br />
              <span className="text-gray-600">student@school.com / student123</span>
            </div>
            <div className="bg-white p-3 rounded">
              <strong className="text-blue-900">Parent:</strong>
              <br />
              <span className="text-gray-600">parent@school.com / parent123</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href="/auth/login"
            className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Go to Login
          </a>
          <a
            href="/"
            className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
