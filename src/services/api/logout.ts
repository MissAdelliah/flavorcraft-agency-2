export function logoutUser(): void {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('profile');
}
