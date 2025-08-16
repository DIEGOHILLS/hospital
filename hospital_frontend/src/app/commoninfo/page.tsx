import Link from 'next/link'

export default function HomePage() {

return (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">

    <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-lg">

      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800">AB Hospital</h1>
        <p className="mt-2 text-gray-600">Patient Management Portal</p>
      </div>

      <div className="flex flex-col space-y-4">
        <Link
          href="/commoninfo/add"
          className="w-full px-4 py-3 font-semibold text-white bg-gray-400 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 text-center transition-colors"
        >
          Register New Patient
        </Link>

        <Link
          href="/commoninfo/fetch"
          className="w-full px-4 py-3 font-semibold text-gray-500 bg-white rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 text-center transition-colors"
        >
          Check Existing Patient
        </Link>
      </div>
    </div>

  </div>
);
}