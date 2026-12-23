"use client";

import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { Lock, Mail, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
import { syncUserProfile } from "@/lib/users";
import { useAuth } from "@/setup";
import {
  AuthAlert,
  AuthCheckbox,
  AuthField,
  AuthGoogleButton,
  AuthLink,
  AuthSubmitButton,
} from "./auth-ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PASSWORD_RULES = [
  { id: "len", label: "8+ characters", test: (v: string) => v.length >= 8 },
  { id: "upper", label: "Uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { id: "num", label: "Number", test: (v: string) => /\d/.test(v) },
] as const;

function getSignupErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/email-already-in-use":
        return "An account with this email already exists. Try signing in instead.";
      case "auth/invalid-email":
        return "Enter a valid email address.";
      case "auth/weak-password":
        return "Password is too weak. Use at least 8 characters.";
      case "auth/popup-closed-by-user":
      case "auth/cancelled-popup-request":
        return "Google sign-up was cancelled.";
      case "auth/popup-blocked":
        return "Popup was blocked by your browser. Please allow popups and try again.";
      case "auth/account-exists-with-different-credential":
        return "An account already exists with this email using a different sign-in method.";
      case "auth/network-request-failed":
        return "Network error. Check your connection and try again.";
      default:
        return "Unable to create your account right now. Please try again.";
    }
  }
  return "Unable to create your account right now. Please try again.";
}

export function SignupForm() {
  const router = useRouter();
  const { signInWithGoogle } = useAuth();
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
      const auth = getFirebaseAuth();
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      await updateProfile(credential.user, { displayName: fullName.trim() });
      await syncUserProfile(credential.user, fullName.trim());
      await sendEmailVerification(credential.user);
      router.push(`/verify-email?email=${encodeURIComponent(email.trim())}`);
    } catch (error) {
      setFormError(getSignupErrorMessage(error));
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

      <div data-auth-reveal className="space-y-2">
        <AuthField
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          disabled={loading}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          error={fieldErrors.password}
          leftIcon={<Lock className="h-4 w-4" />}
          required
        />

        {password.length > 0 && (
          <div className="space-y-1.5 pt-0.5" aria-live="polite">
            <div className="grid grid-cols-3 gap-1.5">
              {PASSWORD_RULES.map((rule, idx) => {
                const passedCount = PASSWORD_RULES.filter((r) => r.test(password)).length;
                const active = idx < passedCount;
                return (
                  <span
                    key={rule.id}
                    className={`h-1 rounded-full transition-colors duration-200 ${
                      active
                        ? passedCount === 3
                          ? "bg-[#171717]"
                          : "bg-[#D5E5A3]"
                        : "bg-[#171717]/10"
                    }`}
                  />
                );
              })}
            </div>
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {PASSWORD_RULES.map((rule) => {
                const met = rule.test(password);
                return (
                  <li
                    key={rule.id}
                    className={`font-mono text-[10px] tracking-[0.02em] transition-colors ${
                      met ? "text-[#171717]" : "text-[#787670]"
                    }`}
                  >
                    {met ? "✓" : "·"} {rule.label}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <div data-auth-reveal>
        <AuthField
          label="Confirm password"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          disabled={loading}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (fieldErrors.confirmPassword) {
              setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }
          }}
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
          onClick={async () => {
            setFormError(null);
            setLoading(true);
            try {
              await signInWithGoogle();
              router.push("/");
            } catch (error) {
              setFormError(getSignupErrorMessage(error));
              setLoading(false);
            }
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
