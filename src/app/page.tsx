import Link from "next/link";
import { RoleNavbar } from "@/components/RoleNavbar";
import { getPrincipalFromRequest } from "@/server/guards";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const principal = await getPrincipalFromRequest().catch(() => null);
  const navbarUser = principal?.type === "USER" ? principal.user : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <RoleNavbar user={navbarUser} activeNav="discover" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section">
        <section className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-lg text-on-surface">
            Discover events worth showing up for
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            EventPulse Step 4 Day 1 authentication and role-based navigation shell is active. Event
            discovery, bookings, organizer console, and check-in follow in subsequent build steps.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            {!navbarUser ? (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-variant font-label text-label-lg"
                >
                  Create Account
                </Link>
              </>
            ) : (
              <div className="text-body-md text-on-surface-variant">
                Signed in as{" "}
                <span className="font-semibold text-on-surface">{navbarUser.email}</span> (
                <span className="font-semibold text-on-surface">{navbarUser.role}</span>
                {navbarUser.orgStatus ? ` · ${navbarUser.orgStatus}` : ""}).
                {navbarUser.role === "ORGANIZER" &&
                navbarUser.orgStatus === "PENDING_APPROVAL" ? (
                  <>
                    {" "}
                    <Link
                      href="/pending-approval"
                      className="text-primary font-semibold hover:text-primary-hover"
                    >
                      View pending approval status
                    </Link>
                  </>
                ) : null}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
