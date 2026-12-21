import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell, VerifyEmailCard } from "@/components/auth";

export const metadata: Metadata = {
  title: "Verify Email",
  description: "Verify your email address to activate your STUDIO® account.",
};

export default function VerifyEmailPage() {
  return (
    <AuthShell
      eyebrow="04 / Verification"
      title="Check your inbox."
      subtitle="We sent a verification link to confirm your email address and activate your workspace."
      showcaseTitle="One step away from your workspace."
      showcaseDescription="Confirming your email keeps your team's design files, prototypes, and feedback secure."
    >
      <Suspense
        fallback={
          <div className="h-36 animate-pulse rounded-xl bg-[#F4F2EC]" />
        }
      >
        <VerifyEmailCard />
      </Suspense>
    </AuthShell>
  );
}
