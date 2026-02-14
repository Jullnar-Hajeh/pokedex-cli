import { describe, expect, test } from "vitest";
import { cleanInput } from "./repl";

describe("cleanInput", () => {
  describe.each([
    {
      input: "  hello  world  ",
      expected: ["hello", "world"],
    },
    {
      input: "Charmander Bulbasaur PIKACHU",
      expected: ["charmander", "bulbasaur", "pikachu"],
    },
    {
      input: "  Gotta   Catch Em     ALL  ",
      expected: ["gotta", "catch", "em", "all"],
    },
  ])("Input: '$input'", ({ input, expected }) => {
    test(`Expected output: ${JSON.stringify(expected)}`, () => {
      const actual = cleanInput(input);

      expect(actual).toHaveLength(expected.length);
      for (const i in expected) {
        expect(actual[i]).toBe(expected[i]);
      }
    });
  });
});
