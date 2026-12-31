export type UserRole = "SUPER_ADMIN" | "SUB_ADMIN" | "INVESTOR";

export type AuthMode = "login" | "forgot";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  /** Future: Sir (SUPER_ADMIN) ke dwara diye gaye permissions (e.g. "portfolio:upload") */
  permissions?: string[];
  isEmailVerified: boolean;
  mustChangePassword?: boolean;
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
}