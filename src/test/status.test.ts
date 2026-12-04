import { describe, it, expect } from "vitest";
import { botOnline } from "@/lib/status.server";

describe("status do bot", () => {
  const agora = Date.parse("2026-12-04T00:00:00Z");
  it("online com batida há 89 s", () => {
    expect(botOnline(new Date(agora - 89_000).toISOString(), agora)).toBe(true);
  });
  it("offline sem sinal por mais de 90 s", () => {
    expect(botOnline(new Date(agora - 91_000).toISOString(), agora)).toBe(false);
  });
  it("offline se nunca bateu", () => {
    expect(botOnline(null, agora)).toBe(false);
  });
});
