// Builds the static site for GitHub Pages into out/, below /aegis-dlp-landing/.
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const next = new URL("./node_modules/next/dist/bin/next", import.meta.url);
const { status } = spawnSync(process.execPath, [next.pathname.replace(/^\/([A-Za-z]:)/, "$1"), "build"], {
  stdio: "inherit",
  env: { ...process.env, NEXT_PUBLIC_BASE_PATH: "/aegis-dlp-landing" },
});
if (status === 0) writeFileSync("out/.nojekyll", ""); // Pages would otherwise skip _next/
process.exit(status ?? 1);
