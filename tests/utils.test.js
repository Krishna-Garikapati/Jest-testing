const isEven = require("../src/utils");

describe("isEven function", () => {
  test("returns true for even number", () => {
    expect(isEven(4)).toBe(true);
  });

  test("returns false for odd number", () => {
    expect(isEven(3)).toBe(false);
  });

  test("returns true for zero", () => {
    expect(isEven(0)).toBe(true);
  });

  test("returns false for negative odd number", () => {
    expect(isEven(-3)).toBe(false);
  });
});