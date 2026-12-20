export function resolveSignalingUrl(
  configured: string | undefined,
  pageHref: string,
  requireExplicit = false
): string {
  const page = new URL(pageHref);
  const raw = configured?.trim();

  if (!raw) {
    if (requireExplicit) {
      throw new Error(
        "Live conferencing is not configured on this site. A secure signaling service must be deployed and connected before joining."
      );
    }
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(page.hostname);
    if (local) {
      return `ws://${page.hostname}:8787`;
    }
    return `${page.protocol === "https:" ? "wss:" : "ws:"}//${page.host}/ws`;
  }

  let endpoint: URL;
  try {
    endpoint = new URL(raw, page.origin);
    if (raw.startsWith("/") && !raw.startsWith("//") && endpoint.origin === page.origin) {
      if (page.protocol === "https:") endpoint.protocol = "wss:";
      if (page.protocol === "http:") endpoint.protocol = "ws:";
    }
  } catch {
    throw new Error("The signaling service URL is invalid.");
  }

  if (
    !["ws:", "wss:"].includes(endpoint.protocol) ||
    endpoint.username ||
    endpoint.password ||
    endpoint.hash ||
    (page.protocol === "https:" && endpoint.protocol !== "wss:")
  ) {
    throw new Error(
      "The signaling service must use a valid secure WSS endpoint on HTTPS pages."
    );
  }
  return endpoint.href;
}
