"use client"

import React, { useState } from 'react';

interface User {
first_name: string;
last_name: string;
email: string;
}
interface PatientData {
uniqueID: string;
date_of_birth: string;
user: User;
}

export function FetchForm() {
const [uid, setUid] = useState<string>('');
const [patientData, setPatientData] = useState<PatientData | null>(null);
const [error, setError] = useState<string>('');
const [loading, setLoading] = useState<boolean>(false);

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  setPatientData(null);

  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_DJANGO_API_URL}/commoninfo/fetch/?uid=${uid}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to fetch patient data.');
    }
    setPatientData(data as PatientData);
  } catch (err) {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError('An unknown error occurred.');
    }
  } finally {
    setLoading(false);
  }
};

return (
  <>
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="uid" className="block text-sm font-medium text-gray-700">Unique ID (UID)</label>
        <input
          type="text"
          name="uid"
          id="uid"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
          required
          className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 text-gray-600"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 font-semibold text-white bg-gray-500 rounded-lg hover:bg-gray-700 disabled:bg-gray-400"
      >
        {loading ? 'Searching...' : 'SUBMIT'}
      </button>
    </form>

    {error && <div className="p-3 mt-4 text-red-800 bg-red-100 border border-red-200 rounded-md">{error}</div>}
    
    {patientData && (
      <div className="p-4 mt-6 border border-gray-200 rounded-lg bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900">Patient Details</h3>
        <div className="mt-2 space-y-1 text-gray-700">
          <p><strong>Name:</strong> {patientData.user.first_name} {patientData.user.last_name}</p>
          <p><strong>Unique ID:</strong> {patientData.uniqueID}</p>
          <p><strong>Date of Birth:</strong> {patientData.date_of_birth}</p>
        </div>
      </div>
    )}
  </>
);
}