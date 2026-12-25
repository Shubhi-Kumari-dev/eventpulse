import { NextResponse } from "next/server";
import { ZodError } from "zod";

export type ErrorCode =
  | "VALIDATION"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "ORG_PENDING"
  | "NOT_FOUND"
  | "SOLD_OUT"
  | "LIMIT_EXCEEDED"
  | "HOLD_EXPIRED"
  | "ALREADY_USED"
  | "NOT_CANCELLABLE"
  | "HAS_BOOKINGS"
  | "OUTSIDE_CHECKIN_WINDOW"
  | "RATE_LIMITED";

export class AppError extends Error {
  public readonly status: number;
  public readonly code: ErrorCode;

  constructor(status: number, code: ErrorCode, message: string) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}

export function jsonOk<T>(data: T, init?: ResponseInit): NextResponse<{ data: T }> {
  return NextResponse.json({ data }, init);
}

export function jsonError(err: unknown): NextResponse<{ error: { code: ErrorCode; message: string } }> {
  if (err instanceof AppError) {
    return NextResponse.json(
      { error: { code: err.code, message: err.message } },
      { status: err.status }
    );
  }

  if (err instanceof ZodError) {
    const firstIssue = err.issues[0];
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION",
          message: firstIssue?.message || "Invalid request input.",
        },
      },
      { status: 400 }
    );
  }

  console.error("Unhandled API error:", err instanceof Error ? err.message : "Unknown error");
  return NextResponse.json(
    {
      error: {
        code: "VALIDATION",
        message: "An unexpected error occurred.",
      },
    },
    { status: 500 }
  );
}
