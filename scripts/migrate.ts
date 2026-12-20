import { execFileSync } from "node:child_process";

import { guestbookDatabaseId } from "../cloudflare.config.ts";

execFileSync(
  "cf",
  ["d1", "migrations", "apply", guestbookDatabaseId, "--local"],
  {
    stdio: "inherit",
  },
);
