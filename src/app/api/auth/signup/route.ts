import { jsonError, jsonOk } from "@/server/errors";
import { assertSameOrigin } from "@/server/security";
import { signupUser } from "@/server/services/auth";
import { buildSessionCookieAttributes, getSessionCookieName } from "@/server/session";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = await request.json().catch(() => null);
    const result = await signupUser(body);

    const response = jsonOk({ user: result.user }, { status: 201 });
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
