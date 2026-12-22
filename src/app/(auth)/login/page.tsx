import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignInForm } from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign In — RedThread",
};

export default function LoginPage() {
  return (
    <AuthShell mode="login">
      <SignInForm />
    </AuthShell>
  );
}
