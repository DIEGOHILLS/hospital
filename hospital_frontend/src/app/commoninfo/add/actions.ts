"use server";

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export interface FormState {
message: string | null;
}


export async function registerPatient(
prevState: FormState,
formData: FormData
): Promise<FormState> {
const rawFormData = {
  first_name: formData.get('first_name'),
  last_name: formData.get('last_name'),
  email: formData.get('email'),
  date_of_birth: formData.get('date_of_birth'),
};

try {
  const res = await fetch(`${process.env.NEXT_PUBLIC_DJANGO_API_URL}/commoninfo/add/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(rawFormData),
  });

  if (!res.ok) {
    const errorData = await res.json();
    return { message: Object.values(errorData).join(', ') };
  }
} catch (error) {
  if (error instanceof Error) {
    return { message: error.message };
  }
  return { message: 'An unknown error occurred.' };
}

redirect('/commoninfo');

}