import { describe, expect, it } from "vitest";
import { createSignalingOriginPolicy } from "./origin-policy.ts";
import { apiCorsHeaders } from "./http-cors.ts";

const policy = createSignalingOriginPolicy(
  "https://xtreemze.github.io,https://meet.example.com",
  true
);

describe("API cross-origin response policy", () => {
  it("permits explicitly approved GitHub Pages origins", () => {
    expect(
      apiCorsHeaders("https://xtreemze.github.io", policy)
    ).toMatchObject({
      "access-control-allow-origin": "https://xtreemze.github.io",
      "access-control-allow-methods": "GET, POST, OPTIONS",
      vary: "Origin"
    });
  });

  it("does not grant access to unapproved websites", () => {
    expect(
      apiCorsHeaders("https://untrusted.example", policy)
    ).not.toHaveProperty("access-control-allow-origin");
  });

  it("does not grant an origin for requests without one", () => {
    expect(apiCorsHeaders(undefined, policy)).not.toHaveProperty(
      "access-control-allow-origin"
    );
  });
});
