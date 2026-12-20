import { describe, expect, inject, it } from "vitest";

describe("GET /api/v1/status", () => {
  it("retorna 200 com a data e hora atual e o status do banco", async () => {
    const before = Date.now();
    const response = await fetch(`${inject("baseUrl")}/api/v1/status`);
    const after = Date.now();

    expect(response.status).toBe(200);

    const body = await response.json();
    const updatedAt = new Date(body.updated_at);

    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before - 1000);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(after + 1000);

    const { database } = body.dependencies;

    expect(database.version).toMatch(/^19\.0\b/);
    expect(database.max_connections).toBe(100);
    expect(database.opened_connections).toBe(1);
  });
});
