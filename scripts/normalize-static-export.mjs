import { readdir, rename } from "node:fs/promises";
import { join, relative, sep } from "node:path";

async function normalizeSegments(directory, route) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await normalizeSegments(file, route ?? (entry.name.startsWith("__next.") ? directory : undefined));
    } else if (route && entry.isFile() && entry.name.endsWith(".txt")) {
      const filename = relative(route, file).split(sep).join(".");
      await rename(file, join(route, filename));
    }
  }
}

// The Windows exporter preserves backslashes in segment paths. The router
// requests the same flat, dot-separated filenames on every operating system.
if (process.platform === "win32") await normalizeSegments("out");
