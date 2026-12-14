const fs = require("node:fs");
const fsp = require("node:fs/promises");

async function main() {
  const note = "Node.js can work with local files.\\n";
  await fsp.writeFile("notes.txt", note, "utf8");
  const content = await fsp.readFile("notes.txt", "utf8");
  console.log("Async result:", content);
  const syncContent = fs.readFileSync("notes.txt", "utf8");
  console.log("Sync result:", syncContent);
}

main().catch((error) => console.error("File operation failed:", error.message));
