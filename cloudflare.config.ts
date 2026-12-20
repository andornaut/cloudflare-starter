import { bindings, defineConfig } from "cf/config";

export const guestbookDatabaseId = "276030c4-650d-4779-a99b-e55e3167877d";

export default defineConfig({
  worker: {
    name: "cloudflare-starter",
    compatibilityDate: "2026-08-11",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      ADMIN_SECRET: bindings.secret(),
      DB: bindings.d1({ name: "guestbook-db", id: guestbookDatabaseId }),
    },
    observability: { enabled: true },
  },
});
