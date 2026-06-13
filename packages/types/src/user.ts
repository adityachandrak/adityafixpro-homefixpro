export type UserRole = 'customer' | 'provider' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  email_verified?: boolean;
  phone_verified?: boolean;
  created_at?: string;
}

export interface AuthTokenPayload {
  userId: number;
  role: UserRole;
}
