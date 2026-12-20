export type UserRole = "user" | "admin";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image?: string | null;
};

export type AuthJwtPayload = {
  id: string;
  email: string;
  role: UserRole;
};
