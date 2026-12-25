"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SignInFormProps {
  demoMode: boolean;
}

const DEMO_ACCOUNTS = [
  { label: "Demo Attendee", email: "aarav.sharma@example.com" },
  { label: "Demo Organizer", email: "organizer@example.com" },
  { label: "Demo Admin", email: "admin@example.com" },
] as const;

export function SignInForm({ demoMode }: SignInFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [demoSelectedEmail, setDemoSelectedEmail] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    const passwordToSend =
      demoMode && demoSelectedEmail === email && password === "••••••••"
        ? "__DEMO_QUICK_LOGIN__"
        : password;

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: passwordToSend }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setErrorMessage(payload?.error?.message || "Invalid email or password.");
        return;
      }

      const signedInUser = payload?.data?.user;
      if (
        signedInUser?.role === "ORGANIZER" &&
        signedInUser?.orgStatus === "PENDING_APPROVAL"
      ) {
        router.push("/pending-approval");
      } else {
        router.push("/");
      }
      router.refresh();
    } catch {
      setErrorMessage("Unable to sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleDemoFill(demoEmail: string) {
    setEmail(demoEmail);
    setPassword("••••••••");
    setDemoSelectedEmail(demoEmail);
    setErrorMessage(null);
  }

  return (
    <div className="w-full max-w-md flex flex-col gap-gutter-lg">
      {/* Auth Card (Frame 4A) */}
      <section
        aria-labelledby="auth-heading"
        className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-xl"
      >
        {/* Two-option Toggle */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="grid grid-cols-2 gap-gutter-xs p-gutter-xs rounded bg-surface-variant border border-outline-variant"
        >
          <button
            type="button"
            role="tab"
            aria-selected="true"
            className="py-gutter-sm px-gutter-md rounded-sm bg-surface text-on-surface border border-outline-variant text-center font-label text-label-lg"
          >
            Sign In
          </button>
          <Link
            href="/register"
            role="tab"
            aria-selected="false"
            className="py-gutter-sm px-gutter-md rounded-sm bg-transparent text-on-surface-variant hover:text-on-surface text-center font-label text-label-lg transition-colors duration-state-change ease-state-change"
          >
            Create Account
          </Link>
        </div>

        {/* Heading */}
        <h1 id="auth-heading" className="font-headline text-headline-lg text-on-surface">
          Sign in to EventPulse
        </h1>

        {errorMessage ? (
          <div
            role="alert"
            className="rounded border border-error-border bg-error-container px-gutter-md py-gutter-sm text-body-md text-on-error-container"
          >
            {errorMessage}
          </div>
        ) : null}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          {/* Email Address */}
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="email-input" className="font-label text-label-lg text-on-surface">
              Email address
            </label>
            <input
              id="email-input"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setDemoSelectedEmail(null);
              }}
              placeholder="you@example.com"
              className="w-full px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <label htmlFor="password-input" className="font-label text-label-lg text-on-surface">
                Password
              </label>
              <Link
                href="/login#forgot-password"
                className="font-label text-label-md text-primary hover:text-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <input
                id="password-input"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setDemoSelectedEmail(null);
                }}
                placeholder="Enter your password"
                className="w-full pl-gutter-md pr-10 py-gutter-sm rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                {showPassword ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                    <line x1="2" y1="2" x2="22" y2="22" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary font-label text-label-lg cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-body-md text-on-surface-variant">
          <span>New to EventPulse?</span>
          <Link
            href="/register"
            className="font-label text-label-lg text-primary hover:text-primary-hover ml-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
          >
            Create an account
          </Link>
        </p>
      </section>

      {/* Demo Quick-Fill Box (DEMO_MODE only) */}
      {demoMode ? (
        <aside
          aria-label="Demo accounts"
          className="border border-dashed border-outline rounded-md bg-surface p-gutter-lg flex flex-col gap-gutter-md"
        >
          <p className="font-label text-label-md text-on-surface-variant text-center">
            Demo only — not available in production
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
            {DEMO_ACCOUNTS.map((demo) => (
              <button
                key={demo.email}
                type="button"
                onClick={() => handleDemoFill(demo.email)}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-surface-variant text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary font-label text-label-md cursor-pointer"
              >
                {demo.label}
              </button>
            ))}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
