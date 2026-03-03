#!/usr/bin/env node
/**
 * Creates a source bundle for extension store submission.
 * Excludes node_modules, dist, and build output.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import archiver from "archiver";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const EXCLUDE = ["node_modules", "dist", "build", ".git", ".cursor"];
const VERSION = JSON.parse(
  fs.readFileSync(path.join(rootDir, "package.json"), "utf8")
).version;

function shouldExclude(filePath) {
  const parts = path.relative(rootDir, filePath).split(path.sep);
  return EXCLUDE.some((excluded) => parts.includes(excluded));
}

function addDirectory(archive, dirPath, archivePath = "") {
  const fullPath = path.join(rootDir, dirPath);
  if (!fs.existsSync(fullPath)) return;

  const entries = fs.readdirSync(fullPath, { withFileTypes: true });
  for (const entry of entries) {
    const relPath = path.join(dirPath, entry.name);
    const archiveRelPath = archivePath
      ? path.join(archivePath, entry.name)
      : entry.name;

    if (shouldExclude(relPath) || entry.name === ".DS_Store") continue;

    if (entry.isDirectory()) {
      addDirectory(archive, relPath, archiveRelPath);
    } else {
      archive.file(path.join(rootDir, relPath), { name: archiveRelPath });
    }
  }
}

function addFile(archive, filePath) {
  const fullPath = path.join(rootDir, filePath);
  if (fs.existsSync(fullPath)) {
    archive.file(fullPath, { name: filePath });
  }
}

async function main() {
  const distDir = path.join(rootDir, "dist");
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }

  const zipPath = path.join(distDir, `bt-linkding-${VERSION}-source.zip`);
  const output = fs.createWriteStream(zipPath);
  const archive = archiver("zip", { zlib: { level: 9 } });

  output.on("close", () => {
    console.log(`✅ Source bundle: ${zipPath}`);
    console.log(`   ${(archive.pointer() / 1024).toFixed(1)} KB`);
  });

  archive.on("error", (err) => {
    throw err;
  });

  archive.pipe(output);

  // Add directories (pass dir as archivePath so structure is preserved)
  for (const dir of ["src", "options", "popup", "styles", "icons", "docs"]) {
    addDirectory(archive, dir, dir);
  }

  // Add root files
  for (const file of [
    "package.json",
    "package-lock.json",
    "rollup.config.js",
    "build.sh",
    "README.md",
    "manifest.json",
    "manifest.firefox.json",
    "manifest.chrome.json",
  ]) {
    addFile(archive, file);
  }

  // LICENSE (try common variants)
  for (const name of ["LICENSE.txt", "LICENSE", "LICENSE.md"]) {
    if (fs.existsSync(path.join(rootDir, name))) {
      addFile(archive, name);
      break;
    }
  }

  await archive.finalize();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
