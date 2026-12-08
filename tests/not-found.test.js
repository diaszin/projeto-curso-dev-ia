import { describe, expect, inject, it } from "vitest";

describe("endereço inexistente", () => {
  it("retorna 404", async () => {
    const response = await fetch(`${inject("baseUrl")}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
