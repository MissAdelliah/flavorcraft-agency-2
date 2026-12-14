import { REGISTER_URL } from './config';
import type { Register, RegisterResponse } from '@/types/auth';

export async function registerUser(
  userData: Register,
): Promise<RegisterResponse['data']> {
  const response = await fetch(`${REGISTER_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.errors?.[0]?.message || 'Registration failed');
  }

  return (responseData as RegisterResponse).data;
}
