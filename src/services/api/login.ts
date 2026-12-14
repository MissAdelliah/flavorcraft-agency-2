import { LOGIN_URL } from './config';
import { Login, LoginResponse } from '@/types/auth';

export async function loginUser(
  credentials: Login,
): Promise<LoginResponse['data']> {
  const response = await fetch(LOGIN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.errors?.[0]?.message || 'Login failed');
  }

  const { accessToken, ...profile } = (responseData as LoginResponse).data;

  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('profile', JSON.stringify(profile));

  return (responseData as LoginResponse).data;
}
