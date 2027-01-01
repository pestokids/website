import { describe, expect, it } from "vitest";
import { GET } from "./.well-known/apple-app-site-association/route";

describe("/.well-known/apple-app-site-association", () => {
  it("answers 200 as JSON, without a redirect or a cookie", () => {
    const response = GET();
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/json");
    expect(response.headers.has("Location")).toBe(false);
    expect(response.headers.has("Set-Cookie")).toBe(false);
  });

  it("opens the app for invites and nothing else", async () => {
    expect(await GET().json()).toEqual({
      applinks: {
        details: [
          {
            appIDs: ["B6U2Y3B8L8.com.pestokids", "B6U2Y3B8L8.com.pestokids.dev"],
            components: [{ "/": "/i/*", comment: "Invites" }],
          },
        ],
      },
    });
  });
});
