import { test, expect } from "@playwright/test";

test("a recruiter can log in with the demo button", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Demo login (for recruiters)").click();
  // The home screen's big + button only shows once logged in
  await expect(
    page.getByRole("button", { name: "Start workout" }),
  ).toBeVisible();
});
