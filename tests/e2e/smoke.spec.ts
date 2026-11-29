import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PDFDocument } from "pdf-lib";

async function createSamplePdfBuffer(pageCount = 3): Promise<Buffer> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    const page = doc.addPage([300, 400]);
    page.drawText(`Sample Page ${i + 1}`, { x: 40, y: 200, size: 16 });
  }
  const bytes = await doc.save();
  return Buffer.from(bytes);
}

test.describe("SnapWorkKit Core Routes, Tools & Accessibility", () => {
  test("homepage loads, filters tools, and passes axe accessibility scan", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Fast Browser Tools That Never Upload Your Files/i })
    ).toBeVisible();

    const searchBox = page.getByLabel(/Search browser tools/i);
    await searchBox.fill("PDF Page Studio");
    await expect(page.getByRole("link", { name: /PDF Page Studio/i }).first()).toBeVisible();

    const axeResults = await new AxeBuilder({ page }).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test("percentage calculator handles normal inputs and zero division safely", async ({ page }) => {
    await page.goto("/tools/percentage-calculator");
    await expect(page.getByText("84.00%")).toBeVisible();

    const obtained = page.getByLabel("Obtained Marks");
    const total = page.getByLabel("Total Marks");

    await obtained.click();
    await obtained.fill("450");
    await total.click();
    await total.fill("500");
    await expect(page.getByText("90.00%")).toBeVisible();

    await total.click();
    await total.fill("0");
    await expect(page.getByText("Enter valid marks")).toBeVisible();
  });

  test("CSV to JSON converter converts valid CSV and catches invalid input", async ({ page }) => {
    await page.goto("/tools/csv-json-converter");
    await page.getByRole("button", { name: "Convert CSV → JSON" }).click();
    await expect(page.getByLabel("Converted Output")).toContainText("Data Structures");

    await page.getByRole("button", { name: "Clear" }).click();
    await page.getByRole("button", { name: "Convert CSV → JSON" }).click();
    await expect(page.locator("main").getByRole("alert")).toContainText("header row");
  });

  test("PDF Page Studio processes a generated valid PDF and rejects corrupt bytes", async ({ page }) => {
    await page.goto("/tools/pdf-page-studio");
    const fileInput = page.locator('input[type="file"]');

    // 1. Corrupt PDF check
    await fileInput.setInputFiles({
      name: "corrupt.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("not-a-valid-pdf-header"),
    });
    await page.getByRole("button", { name: /Run PDF Action/i }).click();
    await expect(page.locator("main").getByRole("alert")).toContainText(/Failed to parse PDF/i);

    // 2. Valid 3-page PDF check
    const validPdf = await createSamplePdfBuffer(3);
    await fileInput.setInputFiles({
      name: "sample-3-pages.pdf",
      mimeType: "application/pdf",
      buffer: validPdf,
    });
    await page.getByRole("button", { name: "Reverse Order" }).click();
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: /Run PDF Action/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain("sample-3-pages-reversed.pdf");
  });

  test("legal and static routes return 200 OK without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    for (const route of ["/about", "/privacy-policy", "/terms", "/blog", "/prompts"]) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
    }
    expect(errors).toEqual([]);
  });
});