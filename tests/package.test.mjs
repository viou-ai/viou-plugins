import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  readdirSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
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
    assert.doesNotMatch(metadata, /allow_implicit_invocation:\s*false/u);
    assert.ok(metadata.includes(resource));
    assert.ok(!text.includes("/Users/"));
  }
});

function packageFixture(t) {
  const cwd = mkdtempSync(path.join(tmpdir(), "viou-zip-test-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const dir of ["scripts", "plugins", "submission"])
    cpSync(path.join(root, dir), path.join(cwd, dir), { recursive: true });

  const source = path.join(cwd, "plugins/viou");
  const build = (...args) =>
    execFileSync(process.execPath, ["scripts/package.mjs", ...args], {
      cwd,
      encoding: "utf8",
      stdio: "pipe",
    }).trim();
  return { source, build };
}

test("both ZIPs contain only plugin files and differ only in OAuth metadata", (t) => {
  const { source, build } = packageFixture(t);
  writeFileSync(path.join(source, "skills/design-ui/.env"), "local only");
  writeFileSync(path.join(source, "assets/debug.log"), "local only");
  execFileSync("zip", ["-q", "release.zip", "assets/debug.log"], {
    cwd: source,
  });
  const expected = [
    ".claude-plugin/plugin.json",
    ".mcp.json",
    "LICENSE",
    "README.md",
    "assets/icon.png",
    "mcp.json",
    "plugin.json",
    ...readdirSync(path.join(plugin, "skills")).flatMap((name) => [
      `skills/${name}/SKILL.md`,
      `skills/${name}/agents/openai.yaml`,
    ]),
  ].sort();
  const native = build();
  const submission = build("--openai-submission");
  for (const output of [native, submission]) {
    const files = execFileSync("unzip", ["-Z1", output], { encoding: "utf8" });
    assert.deepEqual(files.trim().split("\n").sort(), expected);
  }

  const read = (zip, file) => execFileSync("unzip", ["-p", zip, file]);
  const ordinary = JSON.parse(read(native, "mcp.json").toString());
  const prepared = JSON.parse(read(submission, "mcp.json").toString());
  assert.deepEqual(
    prepared.mcpServers.viou.extensions["com.openai"].auth,
    json("submission/openai-auth.json"),
  );
  delete prepared.mcpServers.viou.extensions;
  assert.deepEqual(prepared, ordinary);
  for (const name of expected) {
    if (name === "mcp.json") continue;
    assert.deepEqual(read(native, name), read(submission, name));
  }
});

test("packaging rejects symlinked source directories", (t) => {
  const { source, build } = packageFixture(t);
  const assets = path.join(source, "assets");
  const elsewhere = path.join(source, "original-assets");
  renameSync(assets, elsewhere);
  symlinkSync(elsewhere, assets, "dir");
  assert.throws(() => build(), /symlinks/u);
});
