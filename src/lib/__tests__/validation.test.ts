import {
  validateEmail,
  validatePassword,
  validateSetInput,
} from "../validation";

describe("validateEmail", () => {
  it("accepts a normal address and trims spaces", () => {
    expect(validateEmail("  vitor@example.com ")).toBeNull();
  });
  it("rejects an address without a domain", () => {
    expect(validateEmail("vitor@")).not.toBeNull();
  });
});

describe("validatePassword", () => {
  it("needs at least 8 characters", () => {
    expect(validatePassword("ab1")).toMatch(/8 characters/);
  });
  it("needs a letter and a number", () => {
    expect(validatePassword("abcdefgh")).toMatch(/letter and a number/);
    expect(validatePassword("abcdefg1")).toBeNull();
  });
});

describe("validateSetInput", () => {
  it("accepts a normal set", () => {
    expect(validateSetInput(10, 40)).toBeNull();
  });
  it("rejects zero, fractional and huge reps", () => {
    expect(validateSetInput(0, 40)).not.toBeNull();
    expect(validateSetInput(10.5, 40)).not.toBeNull();
    expect(validateSetInput(1001, 40)).not.toBeNull();
  });
  it("rejects negative or huge weight", () => {
    expect(validateSetInput(10, -1)).not.toBeNull();
    expect(validateSetInput(10, 1001)).not.toBeNull();
  });
});
