import { describe, it, expect } from "vitest";
import { countSquares } from "./solution";

describe("Day 3 - Foggy Forest", () => {
  it("should return 0 when there are no trees", () => {
    const input = `
      .....
      .....
      .....`;

    expect(countSquares(input)).toBe(0);
  });

  it("should find one small square", () => {
    const input = `
      ##
      ##`;

    expect(countSquares(input)).toBe(1);
  });

  it("should find five squares", () => {
    const input = `
      #.#.#
      .....
      #.#.#
      .....
      #.#.#`;

    expect(countSquares(input)).toBe(5);
  });

  it("should find thirty squares", () => {
    const input = `
      #####
      #####
      #####
      #####
      #####`;

    expect(countSquares(input)).toBe(30);
  });
});
