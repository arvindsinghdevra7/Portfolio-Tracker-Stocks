export type UserRole = "CLIENT" | "ADMIN";

export type AuthMode = "login" | "forgot";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
}