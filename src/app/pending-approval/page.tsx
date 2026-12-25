import Link from "next/link";
import { redirect } from "next/navigation";
import { RoleNavbar } from "@/components/RoleNavbar";
import { getPrincipalFromRequest } from "@/server/guards";

export const dynamic = "force-dynamic";

export default async function PendingApprovalPage() {
  const principal = await getPrincipalFromRequest().catch(() => null);
  if (!principal || principal.type !== "USER") {
    redirect("/login");
  }

  const { user } = principal;
  if (user.role === "ORGANIZER" && user.orgStatus === "APPROVED") {
    redirect("/");
  }

  const displayName = user.orgName || user.name;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <RoleNavbar user={user} activeNav="account" />

      <main className="flex-1 flex items-center justify-center px-gutter-md py-gutter-lg md:py-section pb-24 md:pb-section">
        <article className="w-full max-w-lg rounded-md border border-border bg-surface p-gutter-lg md:p-gutter-xl flex flex-col items-center text-center gap-gutter-md shadow-sm">
          {/* Amber Clock Icon */}
          <div
            className="w-12 h-12 rounded-full bg-warning-container border border-warning-border flex items-center justify-center text-on-warning-container"
            aria-hidden="true"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>

          {/* Amber Badge */}
          <span
            role="status"
            className="inline-flex items-center rounded-full bg-warning-container border border-warning-border px-gutter-md py-gutter-xs text-on-warning-container font-label text-label-sm"
          >
            PENDING APPROVAL
          </span>

          {/* Title & Body Copy (Frame 4D) */}
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-headline-md text-on-surface text-balance">
              Your organizer account is under review
            </h1>
            <p className="font-body text-body-md text-on-surface-muted text-pretty max-w-prose">
              An EventPulse Admin verifies organizer applications before you can publish events. You
              can still browse or book events as an attendee.
            </p>
          </div>

          {/* Small Muted Identity Line */}
          <p className="font-body text-body-sm text-on-surface-muted">
            {displayName} · {user.email}
          </p>

          {/* Primary Action Button */}
          <footer className="w-full pt-gutter-sm">
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-gutter-sm text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 font-label text-label-lg"
            >
              Back to Event Discovery
            </Link>
          </footer>
        </article>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border"
        aria-label="Mobile bottom navigation"
      >
        <div className="grid grid-cols-3 h-16">
          <Link
            href="/"
            className="flex flex-col items-center justify-center gap-gutter-xs text-on-surface-muted hover:text-on-surface"
          >
            <span className="font-label text-label-sm">Discover</span>
          </Link>
          <Link
            href="/bookings"
            className="flex flex-col items-center justify-center gap-gutter-xs text-on-surface-muted hover:text-on-surface"
          >
            <span className="font-label text-label-sm">My Bookings</span>
          </Link>
          <Link
            href="/pending-approval"
            className="flex flex-col items-center justify-center gap-gutter-xs text-primary"
          >
            <span className="font-label text-label-sm">Account</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
