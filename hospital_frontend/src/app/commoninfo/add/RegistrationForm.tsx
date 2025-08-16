"use client"

import { useFormStatus } from 'react-dom'
import { registerPatient, type FormState } from './actions'
import { useActionState } from 'react'

const initialState: FormState = {
    message: null,
}

function SubmitButton() {
    const { pending } = useFormStatus()

    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full px-4 py-2 font-semibold text-white bg-gray-500 rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
            {pending ? 'Submitting...' : 'SUBMIT'}
        </button>
    )
}

export function RegistrationForm() {
    const [state, formAction] = useActionState(registerPatient, initialState)

    return (
        <form action={formAction} className="space-y-4">
            <div>
                <label
                    htmlFor="first_name"
                    className="block text-sm font-medium text-gray-700"
                >
                    First Name
                </label>

                <input
                    type="text"
                    name="first_name"
                    id="first_name"
                    required
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-600"
                />
            </div>

            <div>
                <label
                    htmlFor="last_name"
                    className="block text-sm font-medium text-gray-700"
                >
                    Last Name
                </label>

                <input
                    type="text"
                    name="last_name"
                    id="last_name"
                    required
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-600"
                />
            </div>

            <div>
                <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                >
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-600"
                />
            </div>

            <div>
                <label
                    htmlFor="date_of_birth"
                    className="block text-sm font-medium text-gray-700"
                >
                    Date of Birth
                </label>

                <input
                    type="date"
                    name="date_of_birth"
                    id="date_of_birth"
                    required
                    className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-600"
                />
            </div>

            {state.message && (
                <p className="p-3 text-sm text-red-800 bg-red-100 border border-red-200 rounded-md">
                    {state.message}
                </p>
            )}

            <SubmitButton />
        </form>
    )
}