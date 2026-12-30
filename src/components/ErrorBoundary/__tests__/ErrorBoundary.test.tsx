import React from "react";
import { Text } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { ErrorBoundary } from "..";

// A component that crashes on purpose, until we tell it not to
let shouldThrow = true;
function Bomb() {
  if (shouldThrow) throw new Error("boom");
  return <Text>All good</Text>;
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    shouldThrow = true;
    // React logs caught errors loudly; keep the test output clean
    jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => jest.restoreAllMocks());

  it("shows the fallback screen when a child crashes", async () => {
    await render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    expect(screen.getByText("Something went wrong")).toBeTruthy();
  });

  it("recovers when the user presses Try again", async () => {
    await render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );
    shouldThrow = false;
    await fireEvent.press(screen.getByText("Try again"));
    expect(screen.getByText("All good")).toBeTruthy();
  });
});
