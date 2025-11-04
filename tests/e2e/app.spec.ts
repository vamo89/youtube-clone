import { test, expect } from "@playwright/test";

test.describe("YouTube clone homepage", () => {
  test("shows the featured catalog on load", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Featured" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Top Espresso Machine Review" })).toBeVisible();
    await expect(page.getByText("Pirados por Café", { exact: true })).toBeVisible();
  });

  test("allows searching for videos", async ({ page }) => {
    await page.goto("/");

    await page.getByPlaceholder("Search").fill("latte");
    await page.getByRole("button", { name: "Search" }).click();

    await expect(page.getByRole("heading", { name: "Search Results" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Latte Art Basics" })).toBeVisible();
  });
});
