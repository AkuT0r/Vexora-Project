import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// A temporary index keeps staged changes and local Git history out of the public ZIP.
const cwd = fileURLToPath(new URL(".", import.meta.url));
const temp = mkdtempSync(join(tmpdir(), "vexora-"));
const git = (...args) =>
  execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_DIR: join(temp, "git"),
      GIT_WORK_TREE: cwd,
      GIT_INDEX_FILE: join(temp, "index"),
    },
  }).trim();
const files = [
  ".gitignore",
  "AGENTS.md",
  "README.md",
  "export.mjs",
  "package.json",
  "package-lock.json",
  "index.html",
  "tsconfig.json",
  "vite.config.ts",
  "src/main.tsx",
  "src/App.tsx",
  "src/index.css",
  "src/courses.ts",
  "src/curriculum.ts",
  "src/utils/cn.ts",
  "src/utils/explainCode.ts",
  "src/Logo.tsx",
  "src/Snowfall.tsx",
  "src/Mascot.tsx",
  "src/CodeTrace.tsx",
  "src/Games.tsx",
  "src/GuessNumber.tsx",
  "src/Debugger.tsx",
  "src/Minesweeper.tsx",
  "src/Snake.tsx",
  "public/mountain.jpg",
  "public/hero-sunset.jpg",
  "public/favicon.svg",
  "src/Daily.tsx",
  "src/dailyCoding.ts",
  "src/Documentation.tsx",
  "public/python.jpg",
  "public/javascript.jpg",
  "public/html.jpg",
  "public/sql.jpg",
  "public/quest.jpg",
  "public/summit.jpg",
];
try {
  git("init", "-q", "-b", "main");
  git("add", "--", ...files);
  git(
    "archive",
    "--format=zip",
    "--prefix=vexora/",
    "--output=" + join(cwd, "public", "vexora-source.zip"),
    git("write-tree"),
  );
  console.log("Готово: public/vexora-source.zip");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
