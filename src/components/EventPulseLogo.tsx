import Link from "next/link";

interface EventPulseLogoProps {
  href?: string;
  badgeText?: string;
  compact?: boolean;
}

export function EventPulseLogo({
  href = "/",
  badgeText,
  compact = false,
}: EventPulseLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-gutter-sm text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
    >
      <span
        className={`${
          compact ? "w-7 h-7" : "w-8 h-8"
        } rounded bg-primary text-on-primary flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      </span>
      <span className="font-headline text-headline-md text-on-surface">
        EventPulse
      </span>
      {badgeText ? (
        <span className="ml-gutter-xs inline-flex items-center px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
          {badgeText}
        </span>
      ) : null}
    </Link>
  );
}
