"use client";

import { ArrowLeft, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  AuthAlert,
  AuthField,
  AuthLink,
  AuthSubmitButton,
} from "./auth-ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError(undefined);
    setLoading(true);
    try {
      // TODO: Replace with Firebase sendPasswordResetEmail(auth, email.trim())
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSubmitted(true);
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
          <div data-auth-reveal>
            <AuthField
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@studio.design"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
