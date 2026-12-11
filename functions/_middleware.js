// Preview password gate for the-lookout-site.pages.dev.
// Locked by default: every request needs the password in the
// PREVIEW_PASSWORD environment variable (set it in Cloudflare:
// Workers & Pages > the-lookout-site > Settings > Variables and secrets).
// If the variable is missing, the site stays locked.
// At launch: delete this file and push.

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export async function onRequest(context) {
  const expected = context.env.PREVIEW_PASSWORD;
  const header = context.request.headers.get("Authorization") || "";

  if (expected && header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const password = decoded.slice(decoded.indexOf(":") + 1);
      if (safeEqual(password, expected)) {
        const res = await context.next();
        const out = new Response(res.body, res);
        out.headers.set("X-Robots-Tag", "noindex, nofollow");
        out.headers.set("Cache-Control", "private, no-store");
        return out;
      }
    } catch (e) {
      // malformed header: fall through to the prompt
    }
  }

  return new Response("The Lookout preview: password required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="The Lookout preview", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
