import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const { scripts } = JSON.parse(read("package.json"));
const { globalEnv } = JSON.parse(read("turbo.json"));
const index = read("README.md");
const table = read("docs/frameworks.md");
const apps = readdirSync(new URL("../apps/", import.meta.url), { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name);

test("dev shortcuts match the example directories", () => {
  assert.ok(apps.length);
  const shortcuts = Object.keys(scripts).filter(key => key.startsWith("dev:"));
  assert.deepEqual(shortcuts.map(key => key.slice(4) + "-example").sort(), apps.sort());
});

for (const app of apps) {
  test(app + " has consistent public key and deployment metadata", () => {
    const dir = "apps/" + app;
    const { name } = JSON.parse(read(dir + "/package.json"));
    const { installCommand } = JSON.parse(read(dir + "/vercel.json"));
    const key = read(dir + "/env.example").match(/^([A-Z_]*STATICFORMS_API_KEY)=/m)?.[1];
    assert.ok(key && globalEnv.includes(key), "missing example key or Turbo cache input");
    assert.ok(table.split("\n").some(line => line.includes("`" + app + "`") && line.includes(key)));
    const row = index.split("\n").find(line => line.includes("root-directory=" + encodeURIComponent(dir) + "&"));
    assert.ok(row?.includes("&env=" + key + "&"), "missing deploy button or wrong key");
    assert.equal(installCommand, "pnpm install --filter " + name + "...");
    assert.ok(scripts["dev:" + app.replace(/-example$/, "")].includes("--filter=" + name));
  });
}
