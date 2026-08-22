import { existsSync, renameSync } from "node:fs";
import { spawnSync } from "node:child_process";

const GH = "index.html";
const HIDDEN = ".gh-index.html";

if (existsSync(GH)) renameSync(GH, HIDDEN);

const env = { ...process.env };
const build = spawnSync(
  process.execPath,
  ["scripts/with-app-env.mjs", "vite", "build"],
  { stdio: "inherit", env },
);
const migrate = spawnSync(process.execPath, ["scripts/migrate.mjs"], {
  stdio: "inherit",
  env,
});

if (existsSync(HIDDEN)) renameSync(HIDDEN, GH);

process.exit(build.status || migrate.status || 0);
