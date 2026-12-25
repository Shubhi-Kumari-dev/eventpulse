import { jsonError, jsonOk } from "@/server/errors";
import { requireSignedInUser } from "@/server/guards";
import { assertSameOrigin } from "@/server/security";
import { getCurrentUserProfile, updateCurrentUserProfile } from "@/server/services/auth";

export async function GET(request: Request) {
  try {
    const principal = await requireSignedInUser(request);
    const user = await getCurrentUserProfile(principal.user.id);
    return jsonOk({ user });
  } catch (err) {
    return jsonError(err);
  }
}

export async function PATCH(request: Request) {
  try {
    assertSameOrigin(request);
    const principal = await requireSignedInUser(request);
    const body = await request.json().catch(() => null);
    const user = await updateCurrentUserProfile(principal.user.id, body);
    return jsonOk({ user });
  } catch (err) {
    return jsonError(err);
  }
}
