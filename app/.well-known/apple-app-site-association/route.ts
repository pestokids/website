/**
 * Tells iPhones that invite links (/i/…) open the Pesto app when it's
 * installed. Every other page stays in the browser. The address, without an
 * extension, and the format are Apple's. Prerendered at build time.
 */
export function GET() {
  return Response.json({
    applinks: {
      details: [
        {
          appIDs: ["B6U2Y3B8L8.com.pestokids", "B6U2Y3B8L8.com.pestokids.dev"],
          components: [{ "/": "/i/*", comment: "Invites" }],
        },
      ],
    },
  });
}
