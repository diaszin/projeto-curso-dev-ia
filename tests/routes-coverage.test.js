import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const APP_DIR = "app";
const TESTS_DIR = "tests";
const ROUTE_FILE = /^(page|route)\.(js|jsx|mjs|ts|tsx)$/;
const TEST_FILE = /\.test\.js$/;
const THIS_FILE = relative(process.cwd(), fileURLToPath(import.meta.url));

function listFiles(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));
}

// Converte app/api/v1/status/route.js em "/api/v1/status". Ignora pastas
// privadas (_pasta) e slots (@slot) e remove grupos de rota ((grupo)).
function routesInApp() {
  const routes = [];

  for (const file of listFiles(APP_DIR)) {
    const parts = relative(APP_DIR, file).split(sep);
    const fileName = parts.pop();

    if (!ROUTE_FILE.test(fileName)) continue;
    if (parts.some((part) => part.startsWith("_") || part.startsWith("@"))) {
      continue;
    }

    const segments = parts.filter((part) => !/^\(.+\)$/.test(part));
    routes.push({ file, path: `/${segments.join("/")}` });
  }

  return routes;
}

// Um teste cobre a rota se fizer a requisição em `${inject("baseUrl")}<rota>`.
// Segmentos dinâmicos ([id], [...slug]) aceitam qualquer valor.
function requestPattern(path) {
  const escaped = path
    .split("/")
    .map((segment) =>
      /^\[.+\]$/.test(segment)
        ? "[^`?#]+"
        : segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    )
    .join("/");

  return new RegExp(`inject\\("baseUrl"\\)\\}${escaped}[\`?#]`);
}

describe("cobertura de rotas", () => {
  const routes = routesInApp();
  const testSources = listFiles(TESTS_DIR)
    .filter((file) => TEST_FILE.test(file) && file !== THIS_FILE)
    .map((file) => readFileSync(file, "utf8"));

  it("encontra rotas em app/", () => {
    expect(routes.length).toBeGreaterThan(0);
  });

  it.each(routes)("$path ($file) tem um teste E2E", ({ path }) => {
    const pattern = requestPattern(path);
    const covered = testSources.some((source) => pattern.test(source));

    expect(
      covered,
      `Nenhum teste em ${TESTS_DIR}/ faz a requisição para ${path}. ` +
        `Crie um teste que chame fetch(\`\${inject("baseUrl")}${path}\`).`,
    ).toBe(true);
  });
});
