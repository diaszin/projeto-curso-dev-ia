import { describe, expect, inject, it } from "vitest";

describe("home", () => {
  it('retorna 200 e mostra "Em construção"', async () => {
    const response = await fetch(`${inject("baseUrl")}/`);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Em construção");
  });
});
