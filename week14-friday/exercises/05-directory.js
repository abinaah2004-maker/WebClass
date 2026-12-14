const fs = require("node:fs/promises");
const path = require("node:path");

async function scanDirectory() {
  const target = process.argv[2] || ".";
  const fullPath = path.resolve(target);
  try {
    const entries = await fs.readdir(fullPath, { withFileTypes: true });
    const files = entries.filter((entry) => entry.isFile());
    const folders = entries.filter((entry) => entry.isDirectory());
    console.log("Directory:", fullPath);
    console.log("Files:", files.length, "| Folders:", folders.length);
    for (const entry of entries) console.log(entry.isDirectory() ? "[DIR] " : "[FILE]", entry.name);
    console.log("JavaScript files:", files.filter((entry) => entry.name.endsWith(".js")).map((entry) => entry.name));
  } catch (error) {
    console.error("Cannot scan folder:", error.message);
    process.exitCode = 1;
  }
}
scanDirectory();
