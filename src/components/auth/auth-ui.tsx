"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import {
  useId,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

export interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  labelAction?: ReactNode;
}

/**
 * Studio-styled accessible input with optional password visibility toggle,
 * inline validation error, and focus ring.
 */
export function AuthField({
  id,
  label,
  error,
  hint,
  leftIcon,
  labelAction,
  type = "text",
  className = "",
  ...props
}: AuthFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-xs font-medium tracking-[0.01em] text-[#171717]"
        >
          {label}
        </label>
        {labelAction}
      </div>

      <div className="relative">
        {leftIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6F6D66]"
          >
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          type={resolvedType}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`h-11 w-full rounded-xl border bg-[#F4F2EC]/60 text-sm text-[#171717] placeholder:text-[#787670] transition-colors duration-200 focus-visible:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFAF7] disabled:cursor-not-allowed disabled:opacity-55 ${
            leftIcon ? "pl-10" : "pl-3.5"
          } ${isPassword ? "pr-11" : "pr-3.5"} ${
            error
              ? "border-red-600/70 focus-visible:ring-red-600"
              : "border-[#171717]/12 hover:border-[#171717]/28"
          } ${className}`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            title={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#6F6D66] transition-all duration-150 hover:bg-[#EBE7DF] hover:text-[#171717] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={hintId} className="text-xs text-[#6F6D66]">
          {hint}
        </p>
      )}
    </div>
  );
}

export interface AuthCheckboxProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  error?: string;
}

export function AuthCheckbox({
  id,
  checked,
  onChange,
  label,
  error,
}: AuthCheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <div className="space-y-1">
      <label
        htmlFor={checkboxId}
        className="group inline-flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#52514D]"
      >
        <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            onChange={(event) => onChange(event.target.checked)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={`flex h-4 w-4 items-center justify-center rounded-[5px] border transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#171717] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#FBFAF7] ${
              checked
                ? "border-[#171717] bg-[#171717] text-[#D5E5A3]"
                : "border-[#171717]/25 bg-[#F4F2EC] group-hover:border-[#171717]/50"
            }`}
          >
            {checked && <Check className="h-3 w-3 stroke-[2.5]" />}
          </span>
        </span>
        <span>{label}</span>
      </label>
      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export interface AuthSubmitButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingLabel?: string;
}

export function AuthSubmitButton({
  children,
  isLoading = false,
  loadingLabel = "Please wait...",
  disabled,
  className = "",
  ...props
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={Boolean(disabled || isLoading)}
      aria-busy={isLoading || undefined}
      className={`group inline-flex w-full cursor-pointer items-center justify-between rounded-full bg-[#171717] py-2 pl-6 pr-2 text-sm font-medium text-[#F4F2EC] shadow-[0_14px_30px_-14px_rgba(23,23,23,0.4)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#262624] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFAF7] disabled:pointer-events-none disabled:opacity-60 ${className}`}
      {...props}
    >
      <span>{isLoading ? loadingLabel : children}</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45">
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

export function AuthGoogleButton({
  isLoading = false,
  onClick,
}: {
  isLoading?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      aria-busy={isLoading || undefined}
      className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#171717]/15 bg-[#FFFFFF] py-2.5 px-5 text-xs font-medium tracking-[0.01em] text-[#171717] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#171717]/30 hover:bg-[#EBE7DF]/60 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFAF7] disabled:pointer-events-none disabled:opacity-60"
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      )}
      <span>Continue with Google</span>
    </button>
  );
}

export function AuthAlert({
  variant,
  message,
}: {
  variant: "error" | "success";
  message: string;
}) {
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
        isError
          ? "border-red-600/20 bg-red-50 text-red-800"
          : "border-[#171717]/15 bg-[#D5E5A3]/45 text-[#171717]"
      }`}
    >
      {isError ? (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" aria-hidden="true" />
      )}
      <span>{message}</span>
    </div>
  );
}

/**
 * Link that performs a subtle GSAP card fade-out before navigating between auth pages.
 */
export function AuthLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const card = document.querySelector<HTMLElement>("[data-auth-card]");
    if (!card) return;

    event.preventDefault();
    gsap.to(card, {
      y: -10,
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => router.push(href),
    });
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
