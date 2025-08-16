
import { RegistrationForm } from './RegistrationForm'
import Link from 'next/link'

export default function RegistrationPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">

      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">

        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Patient Registration</h2>
          <p className="mt-2 text-gray-500">Enter the patient's details below.</p>
        </div>

        <RegistrationForm />

        <div className="text-center">
          <Link
            href="/commoninfo"
            className="text-sm text-gray-700 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

      </div>

    </div>
  )
}
