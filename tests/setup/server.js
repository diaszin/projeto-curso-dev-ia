import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");
const PORT = Number(process.env.TEST_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;

let server;

// Sobe o build de produção (gerado por `next build`) antes dos testes.
export async function setup({ provide }) {
  // `next start` só lê .env.production; as credenciais do Postgres local
  // ficam no .env.development, então carregamos e repassamos ao servidor.
  process.loadEnvFile(".env.development");

  server = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
  });

  let output = "";
  server.stdout.on("data", (chunk) => (output += chunk));
  server.stderr.on("data", (chunk) => (output += chunk));

  await waitForServer(BASE_URL, () => output);
  provide("baseUrl", BASE_URL);
}

// Desliga o servidor ao fim dos testes e espera o processo terminar.
export async function teardown() {
  if (!server || server.exitCode !== null) return;

  const exited = new Promise((resolve) => server.once("exit", resolve));
  server.kill("SIGTERM");

  const timeout = setTimeout(() => server.kill("SIGKILL"), 5_000);
  await exited;
  clearTimeout(timeout);
}

async function waitForServer(url, getOutput, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `next start saiu com código ${server.exitCode}:\n${getOutput()}`,
      );
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${timeoutMs}ms:\n${getOutput()}`);
}
