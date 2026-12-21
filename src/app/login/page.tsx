import type { Metadata } from "next";
import { AuthShell, LoginForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your STUDIO® client and product workspace.",
};

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="01 / Access"
      title="Welcome back."
      subtitle="Sign in to review active sprints, prototypes, and deliverables."
      showcaseTitle="Designing products beyond the brief."
      showcaseDescription="Access your dedicated studio workspace, design systems, and live project milestones in one place."
    >
      <LoginForm />
    </AuthShell>
  );
}
