"use client";

import { useSearchParams } from "next/navigation";
import { FirebaseError } from "firebase/app";
import { sendEmailVerification } from "firebase/auth";
import { ArrowLeft, ArrowUpRight, MailCheck, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import { useAuth } from "@/setup";
import { AuthAlert, AuthLink } from "./auth-ui";

export function VerifyEmailCard() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const emailParam = searchParams.get("email")?.trim();
  const displayEmail = emailParam || user?.email || "your registered email";

  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const handleResend = async () => {
    if (resending || cooldown > 0) return;
    setResending(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const auth = getFirebaseAuth();
      if (!auth.currentUser) {
        setErrorMessage(
          "Please sign in first to resend your verification email."
        );
        return;
      }
      await sendEmailVerification(auth.currentUser);
      setStatusMessage("A new verification link has been sent.");
      setCooldown(30);
    } catch (error) {
      if (error instanceof FirebaseError) {
        if (error.code === "auth/too-many-requests") {
          setErrorMessage(
            "Too many verification requests. Please wait a minute before trying again."
          );
          setCooldown(60);
          return;
        }
        if (error.code === "auth/network-request-failed") {
          setErrorMessage("Network error. Check your connection and try again.");
          return;
        }
      }
      setErrorMessage(
        "Unable to resend verification email right now. Please try again."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div
        data-auth-reveal
        className="flex items-center gap-3.5 rounded-xl border border-[#171717]/10 bg-[#F4F2EC] p-4"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717]">
          <MailCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F6D66]">
            Verification sent to
          </p>
          <p className="truncate text-sm font-semibold text-[#171717]">
            {displayEmail}
          </p>
        </div>
      </div>

      {errorMessage && <AuthAlert variant="error" message={errorMessage} />}
      {statusMessage && <AuthAlert variant="success" message={statusMessage} />}

      <div data-auth-reveal className="space-y-3">
        <AuthLink
          href="/login"
          className="group inline-flex w-full items-center justify-between rounded-full bg-[#171717] py-2 pl-6 pr-2 text-sm font-medium text-[#F4F2EC] shadow-[0_14px_30px_-14px_rgba(23,23,23,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#262624]"
        >
          <span>Continue to sign in</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </AuthLink>

        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#171717]/15 bg-[#F4F2EC] py-2.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#D5E5A3]/45 disabled:cursor-not-allowed disabled:opacity-55"
        >
          <RotateCw
            className={`h-3.5 w-3.5 ${resending ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          {cooldown > 0
            ? `Resend available in ${cooldown}s`
            : resending
              ? "Sending..."
              : "Resend verification email"}
        </button>

        <div className="pt-2 text-center">
          <AuthLink
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52514D] transition-colors hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to sign in
          </AuthLink>
        </div>
      </div>
    </div>
  );
}
