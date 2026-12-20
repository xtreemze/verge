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
  try {
    const url = new URL(origin);
    if (!["http:", "https:"].includes(url.protocol) || url.origin !== origin) {
      return { vary: "Origin" };
    }
  } catch {
    return { vary: "Origin" };
  }
  return {
    vary: "Origin",
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "Accept, Content-Type"
  };
}
