import {
  isSignalingOriginAllowed,
  type SignalingOriginPolicy
} from "./origin-policy.ts";

export function apiCorsHeaders(
  origin: string | undefined,
  policy: SignalingOriginPolicy
): Record<string, string> {
  if (!origin || !isSignalingOriginAllowed(origin, policy)) {
    return { vary: "Origin" };
  }
  return {
    vary: "Origin",
    "access-control-allow-origin": new URL(origin).origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "Accept, Content-Type"
  };
}
