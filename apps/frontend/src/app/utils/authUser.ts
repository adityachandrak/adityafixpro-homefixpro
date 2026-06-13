export type AuthUser = {
  user_id?: number;
  name?: string;
  email?: string;
  phone?: string | null;
  role?: 'customer' | 'provider' | 'admin';
};

export function getStoredUser(): AuthUser | null {
  const rawUser = localStorage.getItem('user');

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
}

export function getDisplayName(fallback = 'Guest') {
  const user = getStoredUser();
  return user?.name?.trim() || user?.email || fallback;
}

export function getFirstName(fallback = 'there') {
  const displayName = getDisplayName(fallback);
  return displayName.split(' ')[0] || fallback;
}
