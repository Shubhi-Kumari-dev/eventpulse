"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function RegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"attendee" | "organizer">("organizer");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          password,
          role,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setErrorMessage(payload?.error?.message || "Could not create account.");
        return;
      }

      if (role === "organizer") {
        router.push("/pending-approval");
      } else {
        router.push("/");
      }
      router.refresh();
    } catch {
      setErrorMessage("Unable to create account right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <article className="w-full max-w-[480px] rounded-md border border-border bg-surface p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
      {/* Sign In / Create Account Toggle */}
      <div className="w-full">
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="grid grid-cols-2 gap-gutter-xs rounded bg-surface-subtle p-gutter-xs border border-border"
        >
          <Link
            href="/login"
            role="tab"
            aria-selected="false"
            className="rounded-sm px-gutter-md py-gutter-sm text-on-surface-muted border border-transparent text-center font-label text-label-lg transition-colors duration-state-change ease-state-change hover:text-on-surface"
          >
            Sign In
          </Link>
          <button
            role="tab"
            aria-selected="true"
            type="button"
            className="rounded-sm bg-surface px-gutter-md py-gutter-sm text-primary border border-border text-center font-label text-label-lg"
          >
            Create Account
          </button>
        </div>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="rounded border border-error-border bg-error-container px-gutter-md py-gutter-sm font-body text-body-md text-on-error-container"
        >
          {errorMessage}
        </div>
      ) : null}

      {/* Registration Form (Frame 4B) */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        {/* Full Name */}
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="full-name" className="font-label text-label-md text-on-surface">
            Full Name
          </label>
          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded border border-border bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Email address */}
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="email-address" className="font-label text-label-md text-on-surface">
            Email address
          </label>
          <input
            id="email-address"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded border border-border bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Password with Show/Hide Eye Button */}
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="password" className="font-label text-label-md text-on-surface">
            Password
          </label>
          <div className="relative flex items-center">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full rounded border border-border bg-surface pl-gutter-md pr-10 py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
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

        {/* Role Selector Cards */}
        <fieldset className="flex flex-col gap-gutter-sm">
          <legend className="font-label text-label-md text-on-surface mb-gutter-xs">
            Select your role
          </legend>

          <div className="grid grid-cols-1 gap-gutter-sm">
            {/* Attendee Role Card */}
            <label
              className={`cursor-pointer rounded-md p-gutter-md flex items-start gap-gutter-sm transition-colors duration-state-change ease-state-change ${
                role === "attendee"
                  ? "border-2 border-primary bg-primary/5"
                  : "border border-border bg-surface hover:border-border-strong"
              }`}
            >
              <input
                type="radio"
                name="role"
                value="attendee"
                checked={role === "attendee"}
                onChange={() => setRole("attendee")}
                className="mt-1 text-primary border-border-strong focus:ring-primary"
              />
              <span className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">Attendee</span>
                <span className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Discover events, book tickets, and access QR passes immediately.
                </span>
              </span>
            </label>

            {/* Organizer Role Card */}
            <label
              className={`cursor-pointer rounded-md p-gutter-md flex items-start gap-gutter-sm transition-colors duration-state-change ease-state-change ${
                role === "organizer"
                  ? "border-2 border-primary bg-primary/5"
                  : "border border-border bg-surface hover:border-border-strong"
              }`}
            >
              <input
                type="radio"
                name="role"
                value="organizer"
                checked={role === "organizer"}
                onChange={() => setRole("organizer")}
                className="mt-1 text-primary border-primary focus:ring-primary"
              />
              <span className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">Organizer</span>
                <span className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Create events and manage door check-in. Requires Admin approval before publishing.
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        {/* Amber Info Box */}
        {role === "organizer" ? (
          <div
            role="status"
            className="rounded border border-warning-border bg-warning-container px-gutter-md py-gutter-sm flex items-start gap-gutter-sm text-on-warning-container"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            <p className="font-body text-body-sm text-on-warning-container text-pretty">
              New organizer accounts start in Pending Approval status until verified by an Admin.
            </p>
          </div>
        ) : null}

        {/* Primary Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-gutter-sm text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 font-label text-label-lg cursor-pointer disabled:opacity-60"
        >
          {submitting ? "Creating account..." : "Create Account"}
        </button>
      </form>
    </article>
  );
}
