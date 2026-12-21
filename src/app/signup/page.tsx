import type { Metadata } from "next";
import { AuthShell, SignupForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your STUDIO® account to collaborate with our product team.",
};

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="02 / Onboarding"
      title="Create your account."
      subtitle="Start collaborating with our design and engineering team."
      showcaseTitle="Built for ambitious product teams."
      showcaseDescription="Join your organization's workspace to comment on builds, track releases, and manage brand assets."
    >
      <SignupForm />
    </AuthShell>
  );
}
