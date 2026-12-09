import { execFileSync } from "node:child_process";
import {
  cp,
  lstat,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const plugin = path.join(root, "plugins/viou");
const submission = process.argv[2] === "--openai-submission";
if (process.argv.length > (submission ? 3 : 2))
  throw new Error("Unknown package option");
const allowed = new Set([
  "plugin.json",
  "mcp.json",
  ".mcp.json",
  ".claude-plugin",
  "skills",
  "assets",
  "README.md",
  "LICENSE",
]);
async function filesIn(directory, relative = "") {
  const files = [];
  for (const name of (await readdir(directory)).sort()) {
    if (!relative && !allowed.has(name))
      throw new Error(`Unexpected plugin entry: ${name}`);
    const entry = path.join(directory, name);
    const child = path.join(relative, name);
    const stat = await lstat(entry);
    if (stat.isSymbolicLink())
      throw new Error(`Symlinks are not packaged: ${child}`);
    if (stat.isDirectory()) files.push(...(await filesIn(entry, child)));
    else if (stat.isFile()) files.push(child);
    else throw new Error(`Unsupported file: ${child}`);
  }
  return files;
}
const manifest = JSON.parse(
  await readFile(path.join(plugin, "plugin.json"), "utf8"),
);
if (manifest.name !== "viou" || !/^\d+\.\d+\.\d+$/u.test(manifest.version))
  throw new Error("Invalid release identity");
const files = await filesIn(plugin);
const output = path.join(
  root,
  "dist",
  `viou-${manifest.version}${submission ? "-openai-submission" : ""}.zip`,
);
await mkdir(path.dirname(output), { recursive: true });
const staging = await mkdtemp(path.join(os.tmpdir(), "viou-package-"));
try {
  await cp(plugin, staging, { recursive: true });
  if (submission) {
    const mcpPath = path.join(staging, "mcp.json");
    const mcp = JSON.parse(await readFile(mcpPath, "utf8"));
    const auth = JSON.parse(
      await readFile(path.join(root, "submission/openai-auth.json"), "utf8"),
    );
    mcp.mcpServers.viou.extensions = { "com.openai": { auth } };
    await writeFile(mcpPath, JSON.stringify(mcp, null, 2) + "\n");
  }
  const archive = path.join(staging, "release.zip");
  execFileSync("zip", ["-X", "-q", archive, ...files], { cwd: staging });
  await cp(archive, output);
} finally {
  await rm(staging, { recursive: true, force: true });
}
process.stdout.write(`${output}\n`);
