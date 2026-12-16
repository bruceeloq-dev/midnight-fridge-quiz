import { describe, expect, it } from "vitest";
import { shouldShowStickyCta } from "../lib/quiz-cta";

describe("Barra fixa do quiz", () => {
  it("só aparece depois de passar do bloco 2", () => {
    expect(shouldShowStickyCta(100, 2000, 2056, 800)).toBe(false);
    expect(shouldShowStickyCta(-1, 2000, 2056, 800)).toBe(true);
  });
  it("desaparece quando o botão final está visível", () => {
    expect(shouldShowStickyCta(-600, 700, 756, 800)).toBe(false);
    expect(shouldShowStickyCta(-600, -20, 36, 800)).toBe(false);
  });
});