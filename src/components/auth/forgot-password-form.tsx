"use client";

import { FirebaseError } from "firebase/app";
import { sendPasswordResetEmail } from "firebase/auth";
import { ArrowLeft, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import {
  AuthAlert,
  AuthField,
  AuthLink,
  AuthSubmitButton,
} from "./auth-ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getResetErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-email":
        return "Enter a valid email address.";
      case "auth/user-not-found":
        return "No account found with this email address.";
      case "auth/too-many-requests":
        return "Too many requests. Please wait a moment and try again.";
      case "auth/network-request-failed":
        return "Network error. Check your connection and try again.";
      default:
        return "Unable to send reset instructions. Please try again.";
    }
  }
  return "Unable to send reset instructions. Please try again.";
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    if (!EMAIL_RE.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError(undefined);
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      await sendPasswordResetEmail(auth, email.trim());
      setSubmitted(true);
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        if (error instanceof FirebaseError) {
          console.error("Password reset error:", error.code, error.message);
        } else {
          console.error("Password reset error:", error);
        }
      }
      setFormError(getResetErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {submitted ? (
        <div data-auth-reveal className="space-y-5">
          <AuthAlert
            variant="success"
            message={`If an account exists for ${email.trim()}, we sent password reset instructions to your inbox.`}
          />
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setEmail("");
            }}
            className="w-full cursor-pointer rounded-full border border-[#171717]/15 bg-[#F4F2EC] py-2.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#D5E5A3]/50"
          >
            Try another email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {formError && <AuthAlert variant="error" message={formError} />}
          <div data-auth-reveal>
            <AuthField
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@studio.design"
              value={email}
              disabled={loading}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(undefined);
              }}
              error={emailError}
              hint="We will send a secure link to reset your password."
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />
          </div>

          <div data-auth-reveal>
            <AuthSubmitButton isLoading={loading} loadingLabel="Sending link...">
              Send reset instructions
            </AuthSubmitButton>
          </div>
        </form>
      )}

      <div data-auth-reveal className="pt-1 text-center">
        <AuthLink
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52514D] transition-colors hover:text-[#171717]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to sign in
        </AuthLink>
      </div>
    </div>
  );
}
