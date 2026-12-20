import { describe, expect, it } from "vitest";
import { resolveSignalingUrl } from "./signaling-endpoint";

describe("resolveSignalingUrl", () => {
  it("resolves root-relative routes using the page transport", () => {
    expect(resolveSignalingUrl("/ws?q=1", "https://a.test/app/")).toBe("wss://a.test/ws?q=1");
    expect(resolveSignalingUrl("/ws", "http://localhost:9000")).toBe("ws://localhost:9000/ws");
    expect(() => resolveSignalingUrl("//other.test/ws", "https://a.test")).toThrow();
  });

  it("uses the local signaling port for localhost development", () => {
    expect(resolveSignalingUrl(undefined, "http://localhost:5173/")).toBe(
      "ws://localhost:8787"
    );
  });

  it("uses the same-origin websocket route for self-hosted production", () => {
    expect(resolveSignalingUrl(undefined, "https://meet.example.com/")).toBe(
      "wss://meet.example.com/ws"
    );
  });

  it("requires explicitly configured signaling for static Pages", () => {
    expect(() =>
      resolveSignalingUrl(undefined, "https://xtreemze.github.io/verge/app/", true)
    ).toThrow("Live conferencing is not configured");
  });

  it("accepts a secure external signaling endpoint on Pages", () => {
    expect(
      resolveSignalingUrl(
        "wss://meet.example.com/ws",
        "https://xtreemze.github.io/verge/app/",
        true
      )
    ).toBe("wss://meet.example.com/ws");
  });

  it("rejects mixed content, credentials and non-websocket protocols", () => {
    for (const endpoint of [
      "ws://meet.example.com/ws",
      "https://meet.example.com/ws",
      "wss://user:pass@meet.example.com/ws",
      "wss://meet.example.com/ws#fragment"
    ]) {
      expect(() =>
        resolveSignalingUrl(endpoint, "https://xtreemze.github.io/verge/app/", true)
      ).toThrow();
    }
  });
});
