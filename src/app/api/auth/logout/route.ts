import { jsonError, jsonOk } from "@/server/errors";
import { assertSameOrigin } from "@/server/security";
import { logoutSession } from "@/server/services/auth";
import {
  buildClearedCookieAttributes,
  extractTokenFromCookieHeader,
  getSessionCookieName,
} from "@/server/session";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const rawToken = extractTokenFromCookieHeader(request.headers.get("cookie"));
    await logoutSession(rawToken);

    const response = jsonOk({ signedOut: true });
    response.cookies.set(getSessionCookieName(), "", buildClearedCookieAttributes());
    return response;
  } catch (err) {
    return jsonError(err);
  }
}
