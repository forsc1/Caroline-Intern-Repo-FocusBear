import { test, expect } from "@jest/globals";
import { add } from "./add.js";

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
});

test("handles negative numbers", () => {
  expect(add(5, -2)).toBe(3);
});