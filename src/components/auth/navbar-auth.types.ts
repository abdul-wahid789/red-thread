import type { AuthUser } from "@/lib/auth.types";

export type NavbarAuthUser = Pick<AuthUser, "name" | "email" | "role">;

export type NavbarAuthState = {
  status: "guest" | "authenticated";
  user: NavbarAuthUser | null;
};

export type UserNameDisplayProps = {
  name?: string | null;
  className?: string;
};
