import { spawnSync } from "node:child_process";
import { copyFile, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const build = spawnSync(process.execPath, [next, "build"], {
  env: { ...process.env, DSS_STATIC_EXPORT: "1" },
  stdio: "inherit",
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

// Next 16.5's Windows exporter leaves nested path separators in the segment
// filenames. Static hosts need the same flat URLs requested by the App Router.
async function normalizeSegments(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    if (!item.isDirectory() || item.name === "_next") continue;
    const folder = join(directory, item.name);
    if (!item.name.startsWith("__next.")) {
      await normalizeSegments(folder);
      continue;
    }
    for (const segment of await readdir(folder, { recursive: true })) {
      if (!segment.endsWith(".txt")) continue;
      const flat = item.name + "." + segment.replaceAll("\\", ".");
      await copyFile(join(folder, segment), join(dirname(folder), flat));
    }
  }
}
if (process.platform === "win32") await normalizeSegments("out");
