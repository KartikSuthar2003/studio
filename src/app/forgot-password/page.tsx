import type { Metadata } from "next";
import { AuthShell, ForgotPasswordForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Request password reset instructions for your STUDIO® account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="03 / Recovery"
      title="Reset password."
      subtitle="Enter the email associated with your account to receive a reset link."
      showcaseTitle="Secure access, effortless recovery."
      showcaseDescription="We will send a time-limited verification link so you can regain access to your studio workspace."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
