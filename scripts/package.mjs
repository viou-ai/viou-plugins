import { execFileSync } from "node:child_process";
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  realpath,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const submission = process.argv[2] === "--openai-submission";
if (process.argv.length > (submission ? 3 : 2))
  throw new Error("Unknown package option");

const skills = [
  "design-ui",
  "manage-design-rules",
  "report-highlights",
  "resolve-findings",
  "review-feedback",
  "setup",
];
const files = [
  ".claude-plugin/plugin.json",
  ".mcp.json",
  "LICENSE",
  "README.md",
  "assets/icon.png",
  "mcp.json",
  "plugin.json",
  ...skills.flatMap((name) => [
    `skills/${name}/SKILL.md`,
    `skills/${name}/agents/openai.yaml`,
  ]),
];

// Check the entire source path, including parent directories, before copying.
async function sourceFile(relative) {
  const source = path.join(root, relative);
  if ((await realpath(source)) !== source || !(await stat(source)).isFile())
    throw new Error(`Expected a regular file without symlinks: ${relative}`);
  return source;
}

const staging = await mkdtemp(path.join(os.tmpdir(), "viou-package-"));
try {
  for (const file of files) {
    const target = path.join(staging, file);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(await sourceFile(`plugins/viou/${file}`), target);
  }
  const manifest = JSON.parse(
    await readFile(path.join(staging, "plugin.json"), "utf8"),
  );
  if (manifest.name !== "viou" || !/^\d+\.\d+\.\d+$/u.test(manifest.version))
    throw new Error("Invalid release identity");

  if (submission) {
    const mcpPath = path.join(staging, "mcp.json");
    const mcp = JSON.parse(await readFile(mcpPath, "utf8"));
    const auth = JSON.parse(
      await readFile(await sourceFile("submission/openai-auth.json"), "utf8"),
    );
    mcp.mcpServers.viou.extensions = { "com.openai": { auth } };
    await writeFile(mcpPath, JSON.stringify(mcp, null, 2) + "\n");
  }
  const archive = path.join(staging, "release.zip");
  execFileSync("zip", ["-X", "-q", archive, ...files], { cwd: staging });
  const output = path.join(
    root,
    "dist",
    `viou-${manifest.version}${submission ? "-openai-submission" : ""}.zip`,
  );
  await mkdir(path.dirname(output), { recursive: true });
  await copyFile(archive, output);
  process.stdout.write(`${output}\n`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
