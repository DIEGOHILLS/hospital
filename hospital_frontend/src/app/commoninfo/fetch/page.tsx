"use server"

import { FetchForm } from './FetchForm';
import Link from 'next/link';

export default async function CheckPatientPage() {
return (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Check Patient Status</h2>
        <p className="mt-2 text-gray-500">Enter the patient's Unique ID (e.g., ABH-XXXXXX).</p>
      </div>
      
      <FetchForm />

      <div className="text-center mt-6">
        <Link href="/commoninfo" className="text-sm text-gray-700 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  </div>
);
}