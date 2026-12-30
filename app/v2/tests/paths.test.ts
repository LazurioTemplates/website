import { describe, expect, test } from "bun:test";
import { root } from "./support";

// Two paths that differ only in case are one file on a Mac, so a checkout
// there loses one of them. The names are read from Git.
function trackedPaths(): string[] {
  const run = Bun.spawnSync(["git", "-c", "core.quotePath=false", "ls-files", "-z"], {
    cwd: root,
    stdout: "pipe",
    stderr: "pipe",
  });
  if (run.exitCode !== 0) throw new Error(`git ls-files failed: ${run.stderr.toString()}`);
  return run.stdout.toString().split("\0").filter(Boolean);
}

describe("paths", () => {
  const paths = trackedPaths();

  test("no two tracked paths differ only in case", () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const path of paths) {
      const key = path.toLowerCase();
      const other = seen.get(key);
      if (other) clashes.push(`${other} ~ ${path}`);
      seen.set(key, path);
    }
    expect(clashes).toEqual([]);
  });
});
