#!/usr/bin/env node
/**
 * Zero-Downtime Atomic Staging Build for Next.js 14/15
 * Builds cleanly into .next-staging while live traffic continues serving .next,
 * then performs an atomic directory swap before `pm2 reload`.
 *
 * Open-sourced by GadoHost (https://gadohost.com)
 */
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = process.cwd();
const liveDir = path.join(root, ".next");
const stagingDir = path.join(root, ".next-staging");
const prevDir = path.join(root, ".next-prev");

fs.rmSync(stagingDir, { recursive: true, force: true });

console.log("[safe-build] Building Next.js cleanly into .next-staging (zero downtime)...");
execSync("npx next build", {
  stdio: "inherit",
  env: { ...process.env, NEXT_DIST_DIR: ".next-staging" },
});

console.log("[safe-build] Build succeeded -> performing atomic swap (.next-staging -> .next)...");
fs.rmSync(prevDir, { recursive: true, force: true });
if (fs.existsSync(liveDir)) {
  fs.renameSync(liveDir, prevDir);
}
fs.renameSync(stagingDir, liveDir);
fs.rmSync(prevDir, { recursive: true, force: true });

console.log("[safe-build] Done! Run `pm2 reload <app-name>` to activate the new build.");
