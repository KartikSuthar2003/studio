"use client";

import { useRouter } from "next/navigation";
import { Lock, Mail, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  AuthAlert,
  AuthCheckbox,
  AuthField,
  AuthGoogleButton,
  AuthLink,
  AuthSubmitButton,
} from "./auth-ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors: typeof fieldErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!acceptedTerms) {
      nextErrors.terms = "You must accept the terms to continue.";
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      // TODO: Replace with Firebase createUserWithEmailAndPassword + updateProfile + sendEmailVerification
      await new Promise((resolve) => setTimeout(resolve, 650));
      router.push(`/verify-email?email=${encodeURIComponent(email.trim())}`);
    } catch {
      setFormError("Unable to create your account right now. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {formError && <AuthAlert variant="error" message={formError} />}

      <div data-auth-reveal>
        <AuthField
          label="Full name"
          type="text"
          name="fullName"
          autoComplete="name"
          placeholder="Alex Rivera"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={fieldErrors.fullName}
          leftIcon={<User className="h-4 w-4" />}
          required
        />
      </div>

      <div data-auth-reveal>
        <AuthField
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@studio.design"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          leftIcon={<Mail className="h-4 w-4" />}
          required
        />
      </div>

      <div data-auth-reveal>
        <AuthField
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          leftIcon={<Lock className="h-4 w-4" />}
          required
        />
      </div>

      <div data-auth-reveal>
        <AuthField
          label="Confirm password"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={fieldErrors.confirmPassword}
          leftIcon={<Lock className="h-4 w-4" />}
          required
        />
      </div>

      <div data-auth-reveal className="pt-1">
        <AuthCheckbox
          checked={acceptedTerms}
          onChange={setAcceptedTerms}
          error={fieldErrors.terms}
          label={
            <>
              I agree to the{" "}
              <span className="font-medium text-[#171717] underline underline-offset-4">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="font-medium text-[#171717] underline underline-offset-4">
                Privacy Policy
              </span>
              .
            </>
          }
        />
      </div>

      <div data-auth-reveal className="pt-1 space-y-3">
        <AuthSubmitButton isLoading={loading} loadingLabel="Creating account...">
          Create account
        </AuthSubmitButton>

        <div className="flex items-center gap-3 py-1">
          <span className="h-px flex-1 bg-[#171717]/10" />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F6D66]">
            or
          </span>
          <span className="h-px flex-1 bg-[#171717]/10" />
        </div>

        <AuthGoogleButton
          isLoading={loading}
          onClick={() => {
            // TODO: Replace with Firebase signInWithPopup(auth, new GoogleAuthProvider())
            setFormError("Google sign-up will connect once Firebase Auth is configured.");
          }}
        />
      </div>

      <p data-auth-reveal className="pt-2 text-center text-xs text-[#52514D]">
        Already have an account?{" "}
        <AuthLink
          href="/login"
          className="font-semibold text-[#171717] underline underline-offset-4 transition-colors hover:text-[#52514D]"
        >
          Sign in
        </AuthLink>
      </p>
    </form>
  );
}
