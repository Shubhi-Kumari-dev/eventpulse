import { jsonError, jsonOk } from "@/server/errors";
import { assertSameOrigin, getClientAddress } from "@/server/security";
import { loginUser } from "@/server/services/auth";
import { buildSessionCookieAttributes, getSessionCookieName } from "@/server/session";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = await request.json().catch(() => null);
    const result = await loginUser({
      rawInput: body,
      rateLimitKey: getClientAddress(request),
    });

    const response = jsonOk({ user: result.user });
    response.cookies.set(
      getSessionCookieName(),
      result.sessionToken,
      buildSessionCookieAttributes(result.expiresAt)
    );
    return response;
  } catch (err) {
    return jsonError(err);
  }
}
