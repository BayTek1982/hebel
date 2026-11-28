// Hintergrunddienst: nimmt Bilder aus dem Teilen-Menü an (BingX, Bitunix, OKX → Hebelrechner)
const GETEILT = "hr-geteilt";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method === "POST" && url.searchParams.has("teilen")) {
    e.respondWith((async () => {
      try {
        const form = await e.request.formData();
        const c = await caches.open(GETEILT);
        let i = 0;
        for (const f of form.getAll("bilder")) {
          if (f && f.size) await c.put(new Request("./geteilt-" + Date.now() + "-" + (i++)), new Response(f, { headers: { "Content-Type": f.type || "image/png" } }));
        }
      } catch (err) {}
      return Response.redirect(new URL("./?geteilt=1", self.registration.scope).href, 303);
    })());
  }
});
