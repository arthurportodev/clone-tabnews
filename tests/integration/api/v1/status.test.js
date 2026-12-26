import { test, expect } from "vitest";

test("GET /api/v1/status consulta o PostgreSQL", async () => {
    const response = await fetch("http://localhost:3000/api/v1/status")

    expect(response.status).toBe(200);

    const body = await response.json();

    expect(body.database.status).toBe("healthy");
    expect(body.database.version).toContain("PostgreSQL");
});