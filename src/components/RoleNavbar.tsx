"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EventPulseLogo } from "@/components/EventPulseLogo";

export interface NavbarUser {
  id: string;
  name: string;
  email: string;
  role: "ATTENDEE" | "ORGANIZER" | "ADMIN";
  orgName: string | null;
  orgStatus: "PENDING_APPROVAL" | "APPROVED" | "REJECTED" | null;
}

interface RoleNavbarProps {
  user: NavbarUser | null;
  activeNav?: "discover" | "bookings" | "auth" | "organizer" | "admin" | "account";
}

function getInitials(label: string): string {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "EP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function RoleNavbar({ user, activeNav = "discover" }: RoleNavbarProps) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const isAdmin = user?.role === "ADMIN";
  const isApprovedOrganizer =
    user?.role === "ORGANIZER" && user.orgStatus === "APPROVED";
  const isPendingOrganizer =
    user?.role === "ORGANIZER" && user.orgStatus === "PENDING_APPROVAL";

  const displayName =
    user?.role === "ORGANIZER" && user.orgName ? user.orgName : user?.name ?? "";
  const initials = getInitials(displayName);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setMenuOpen(false);
      setDrawerOpen(false);
      router.push("/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
          {/* Left: Brand + Desktop Navigation */}
          <div className="flex items-center gap-gutter-xl">
            <EventPulseLogo
              href={isAdmin ? "/admin/organizers" : "/"}
              badgeText={isAdmin ? "Admin" : undefined}
            />

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl h-16">
              {isAdmin ? (
                <Link
                  href="/admin/organizers"
                  aria-current={activeNav === "admin" ? "page" : undefined}
                  className={`h-full inline-flex items-center border-b-2 transition-colors duration-state-change ease-state-change ${
                    activeNav === "admin"
                      ? "border-primary text-primary"
                      : "border-transparent text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="font-label text-label-lg">Organizer Approvals</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/"
                    aria-current={activeNav === "discover" ? "page" : undefined}
                    className={`h-full inline-flex items-center border-b-2 transition-colors duration-state-change ease-state-change ${
                      activeNav === "discover"
                        ? "border-primary text-primary"
                        : "border-transparent text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <span className="font-label text-label-lg">Discover Events</span>
                  </Link>

                  {user ? (
                    <Link
                      href="/bookings"
                      aria-current={activeNav === "bookings" ? "page" : undefined}
                      className={`h-full inline-flex items-center border-b-2 transition-colors duration-state-change ease-state-change ${
                        activeNav === "bookings"
                          ? "border-primary text-primary"
                          : "border-transparent text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      <span className="font-label text-label-lg">My Bookings</span>
                    </Link>
                  ) : null}

                  {isApprovedOrganizer ? (
                    <Link
                      href="/organizer"
                      aria-current={activeNav === "organizer" ? "page" : undefined}
                      className={`h-full inline-flex items-center border-b-2 transition-colors duration-state-change ease-state-change ${
                        activeNav === "organizer"
                          ? "border-primary text-primary"
                          : "border-transparent text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      <span className="font-label text-label-lg">Organizer Console</span>
                    </Link>
                  ) : null}

                  {isPendingOrganizer ? (
                    <Link
                      href="/pending-approval"
                      className="inline-flex items-center rounded-full bg-warning-container border border-warning-border px-2.5 py-0.5 font-label text-label-sm text-on-warning-container"
                    >
                      Pending Approval
                    </Link>
                  ) : null}
                </>
              )}
            </nav>
          </div>

          {/* Right: Guest CTA or Signed-In Account + Mobile Hamburger */}
          <div className="flex items-center gap-gutter-md">
            {!user ? (
              <Link
                href="/login"
                aria-current={activeNav === "auth" ? "page" : undefined}
                className="hidden md:inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary font-label text-label-lg"
              >
                Sign In / Register
              </Link>
            ) : isAdmin ? (
              <div className="hidden md:flex items-center gap-gutter-md">
                <div className="inline-flex items-center gap-gutter-sm">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label text-label-sm">
                    {initials}
                  </span>
                  <span className="font-label text-label-md text-on-surface">
                    {displayName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-variant font-label text-label-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  {signingOut ? "Signing out..." : "Sign Out"}
                </button>
              </div>
            ) : (
              <div className="relative hidden md:block">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-gutter-sm rounded-full border border-outline-variant bg-surface px-gutter-sm py-gutter-xs text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label text-label-sm">
                    {initials}
                  </span>
                  <span className="font-label text-label-md text-on-surface pr-gutter-xs">
                    {displayName}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-on-surface-variant"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {menuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 mt-gutter-sm w-48 rounded-md border border-outline-variant bg-surface p-gutter-xs shadow-sm z-40"
                  >
                    <Link
                      href="/bookings"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-sm px-gutter-md py-gutter-sm font-label text-label-md text-on-surface hover:bg-surface-variant"
                    >
                      My Bookings
                    </Link>
                    {isApprovedOrganizer ? (
                      <Link
                        href="/organizer"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-sm px-gutter-md py-gutter-sm font-label text-label-md text-on-surface hover:bg-surface-variant"
                      >
                        Organizer Console
                      </Link>
                    ) : null}
                    {isPendingOrganizer ? (
                      <Link
                        href="/pending-approval"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-sm px-gutter-md py-gutter-sm font-label text-label-md text-on-surface hover:bg-surface-variant"
                      >
                        Approval Status
                      </Link>
                    ) : null}
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="w-full text-left rounded-sm px-gutter-md py-gutter-sm font-label text-label-md text-on-error-container hover:bg-error-container cursor-pointer disabled:opacity-60"
                    >
                      {signingOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                ) : null}
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface text-on-surface border border-outline-variant hover:bg-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="fixed inset-0 bg-on-surface/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed top-0 right-0 bottom-0 w-72 max-w-full bg-surface border-l border-outline-variant flex flex-col justify-between p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-xl">
              <div className="flex items-center justify-between pb-gutter-lg border-b border-outline-variant">
                <EventPulseLogo
                  href={isAdmin ? "/admin/organizers" : "/"}
                  badgeText={isAdmin ? "Admin" : undefined}
                  compact
                />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded text-on-surface-variant hover:bg-surface-variant"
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
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile drawer navigation" className="flex flex-col gap-gutter-sm">
                {isAdmin ? (
                  <Link
                    href="/admin/organizers"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded text-primary bg-primary-container font-label text-label-lg"
                  >
                    Organizer Approvals
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/"
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded text-on-surface-variant hover:bg-surface-variant hover:text-on-surface font-label text-label-lg"
                    >
                      Discover Events
                    </Link>
                    {user ? (
                      <Link
                        href="/bookings"
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded text-on-surface-variant hover:bg-surface-variant hover:text-on-surface font-label text-label-lg"
                      >
                        My Bookings
                      </Link>
                    ) : null}
                    {isApprovedOrganizer ? (
                      <Link
                        href="/organizer"
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded text-on-surface-variant hover:bg-surface-variant hover:text-on-surface font-label text-label-lg"
                      >
                        Organizer Console
                      </Link>
                    ) : null}
                    {isPendingOrganizer ? (
                      <Link
                        href="/pending-approval"
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded text-on-warning-container bg-warning-container font-label text-label-lg"
                      >
                        Pending Approval
                      </Link>
                    ) : null}
                  </>
                )}

                {!user ? (
                  <Link
                    href="/login"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded bg-primary text-on-primary justify-center mt-gutter-sm font-label text-label-lg"
                  >
                    Sign In / Register
                  </Link>
                ) : (
                  <div className="pt-gutter-md mt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm px-gutter-sm">
                      <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label text-label-sm">
                        {initials}
                      </span>
                      <span className="font-label text-label-md text-on-surface truncate">
                        {displayName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="w-full rounded border border-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-on-error-container hover:bg-error-container cursor-pointer"
                    >
                      {signingOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                )}
              </nav>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
