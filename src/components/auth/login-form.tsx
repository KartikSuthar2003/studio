"use client";

import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { Lock, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getFirebaseAuth } from "@/lib/firebase";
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

function getLoginErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return "Invalid email or password. Please try again.";
      case "auth/user-disabled":
        return "This account has been disabled. Please contact support.";
      case "auth/too-many-requests":
        return "Too many failed attempts. Please wait a moment and try again.";
      case "auth/popup-closed-by-user":
      case "auth/cancelled-popup-request":
        return "Google sign-in was cancelled.";
      case "auth/popup-blocked":
        return "Popup was blocked by your browser. Please allow popups and try again.";
      case "auth/account-exists-with-different-credential":
        return "An account already exists with this email using a different sign-in method.";
      case "auth/network-request-failed":
        return "Network error. Check your connection and try again.";
      default:
        return "Unable to sign in. Please check your credentials.";
    }
  }
  return "Unable to sign in. Please check your credentials.";
}

export function LoginForm() {
  const router = useRouter();
  const { signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    const nextErrors: { email?: string; password?: string } = {};
    if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      if (!credential.user.emailVerified) {
        setSuccessMessage("Please verify your email to continue...");
        router.push(`/verify-email?email=${encodeURIComponent(email.trim())}`);
        return;
      }
      setSuccessMessage("Signed in successfully. Redirecting to Studio...");
      router.push("/");
    } catch (error) {
      setFormError(getLoginErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {formError && <AuthAlert variant="error" message={formError} />}
      {successMessage && <AuthAlert variant="success" message={successMessage} />}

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
            if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
          }}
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
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          disabled={loading}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
          }}
          error={fieldErrors.password}
          leftIcon={<Lock className="h-4 w-4" />}
          labelAction={
            <AuthLink
              href="/forgot-password"
              className="text-xs font-medium text-[#52514D] underline underline-offset-4 transition-colors hover:text-[#171717]"
            >
              Forgot password?
            </AuthLink>
          }
          required
        />
      </div>

      <div data-auth-reveal className="pt-0.5">
        <AuthCheckbox
          checked={rememberMe}
          onChange={setRememberMe}
          label="Remember me on this device"
        />
      </div>

      <div data-auth-reveal className="pt-1 space-y-3">
        <AuthSubmitButton isLoading={loading} loadingLabel="Signing in...">
          Sign in to Studio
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
            setSuccessMessage(null);
            setLoading(true);
            try {
              await signInWithGoogle();
              setSuccessMessage("Signed in with Google. Redirecting to Studio...");
              router.push("/");
            } catch (error) {
              setFormError(getLoginErrorMessage(error));
            } finally {
              setLoading(false);
            }
          }}
        />
      </div>

      <p
        data-auth-reveal
        className="pt-2 text-center text-xs text-[#52514D]"
      >
        New to STUDIO&reg;?{" "}
        <AuthLink
          href="/signup"
          className="font-semibold text-[#171717] underline underline-offset-4 transition-colors hover:text-[#52514D]"
        >
          Create an account
        </AuthLink>
      </p>
    </form>
  );
}
