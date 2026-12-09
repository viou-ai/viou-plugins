import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const plugin = path.join(root, "plugins/viou");
const json = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const resource = "https://app.viou.ai/api/mcp";

test("both catalogs resolve the same contained customer package", () => {
  const codex = json(".agents/plugins/marketplace.json");
  const claude = json(".claude-plugin/marketplace.json");
  assert.equal(codex.name, "viou-plugins");
  assert.equal(claude.name, codex.name);
  assert.equal(codex.plugins.length, 1);
  assert.equal(claude.plugins.length, 1);
  assert.equal(codex.plugins[0].name, "viou");
  assert.equal(claude.plugins[0].name, "viou");
  assert.equal(
    realpathSync(path.resolve(root, codex.plugins[0].source.path)),
    plugin,
  );
  assert.equal(
    realpathSync(path.resolve(root, claude.plugins[0].source)),
    plugin,
  );
  assert.equal(codex.plugins[0].policy.installation, "AVAILABLE");
  assert.equal(codex.plugins[0].policy.authentication, "ON_INSTALL");
});

test("host configurations share release identity, assets and production resource", () => {
  const portable = json("plugins/viou/plugin.json");
  const claude = json("plugins/viou/.claude-plugin/plugin.json");
  assert.equal(portable.name, "viou");
  assert.equal(claude.name, portable.name);
  assert.equal(claude.version, portable.version);
  assert.equal(
    json(".claude-plugin/marketplace.json").plugins[0].version,
    portable.version,
  );
  const openai = portable.extensions["com.openai"];
  for (const key of ["composerIcon", "logo"]) {
    const asset = path.resolve(plugin, openai.interface[key]);
    assert.ok(asset.startsWith(plugin + path.sep));
    assert.ok(existsSync(asset));
  }
  assert.ok(existsSync(path.resolve(plugin, openai.onboardingSkill)));
  assert.equal(json("plugins/viou/.mcp.json").mcpServers.viou.url, resource);
  const server = json("plugins/viou/mcp.json").mcpServers.viou;
  assert.equal(server.url, resource);
  assert.equal(server.type, "streamable-http");
  assert.equal(server.headers, undefined);
  assert.equal(server.extensions, undefined);
  const auth = json("submission/openai-auth.json");
  assert.equal(auth.type, "oauth");
  assert.deepEqual(auth.client, { mode: "dcr" });
  for (const key of ["authorizationUrl", "tokenUrl", "registrationUrl"]) {
    assert.equal(
      new URL(auth[key]).origin,
      "https://xafabafvfuliwsfyqxke.supabase.co",
    );
    assert.ok(new URL(auth[key]).pathname.startsWith("/auth/v1/oauth/"));
  }
});

test("all six skills are discoverable and depend on the same MCP", () => {
  const names = readdirSync(path.join(plugin, "skills")).sort();
  assert.deepEqual(names, [
    "design-ui",
    "manage-design-rules",
    "report-highlights",
    "resolve-findings",
    "review-feedback",
    "setup",
  ]);
  for (const name of names) {
    const text = readFileSync(
      path.join(plugin, "skills", name, "SKILL.md"),
      "utf8",
    );
    const header = /^---\nname: ([a-z-]+)\ndescription: ([^\n]+)\n---\n/u.exec(
      text,
    );
    assert.ok(header, `Valid discovery metadata for ${name}`);
    assert.equal(header[1], name);
    assert.ok(header[2].length > 20);
    const metadata = readFileSync(
      path.join(plugin, "skills", name, "agents/openai.yaml"),
      "utf8",
    );
    assert.match(metadata, /allow_implicit_invocation: true/u);
    assert.ok(metadata.includes(resource));
    assert.ok(!text.includes("/Users/"));
  }
});

test("release ZIP includes host manifests and shared skills without repository files", () => {
  const output = execFileSync(process.execPath, ["scripts/package.mjs"], {
    cwd: root,
    encoding: "utf8",
  }).trim();
  const files = execFileSync("unzip", ["-Z1", output], { encoding: "utf8" })
    .trim()
    .split("\n");
  for (const file of [
    "plugin.json",
    "mcp.json",
    ".mcp.json",
    ".claude-plugin/plugin.json",
    "README.md",
    "assets/icon.png",
  ])
    assert.ok(files.includes(file), file);
  assert.equal(files.filter((name) => name.endsWith("/SKILL.md")).length, 6);
  assert.ok(
    files.every(
      (name) => !name.startsWith("/") && !name.split("/").includes(".."),
    ),
  );
  assert.ok(
    files.every(
      (name) => !/^\.git\/|^\.cache\/|^node_modules\/|^tests\//u.test(name),
    ),
  );
});

test("submission ZIP adds OAuth metadata without changing native files or shared skills", () => {
  const native = execFileSync(process.execPath, ["scripts/package.mjs"], {
    cwd: root,
    encoding: "utf8",
  }).trim();
  const submission = execFileSync(
    process.execPath,
    ["scripts/package.mjs", "--openai-submission"],
    { cwd: root, encoding: "utf8" },
  ).trim();
  const read = (zip, file) =>
    execFileSync("unzip", ["-p", zip, file], { encoding: "utf8" });
  const ordinary = JSON.parse(read(native, "mcp.json"));
  const prepared = JSON.parse(read(submission, "mcp.json"));
  assert.deepEqual(
    prepared.mcpServers.viou.extensions["com.openai"].auth,
    json("submission/openai-auth.json"),
  );
  delete prepared.mcpServers.viou.extensions;
  assert.deepEqual(prepared, ordinary);
  for (const name of readdirSync(path.join(plugin, "skills")))
    assert.equal(
      read(native, `skills/${name}/SKILL.md`),
      read(submission, `skills/${name}/SKILL.md`),
    );
});
