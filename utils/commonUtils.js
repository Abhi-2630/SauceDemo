import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const SCREENSHOTS_DIRECTORY = path.resolve(process.cwd(), 'screenshots');

export async function signIn(loginPage, credentials) {
  if (
    !credentials ||
    typeof credentials.username !== 'string' ||
    typeof credentials.password !== 'string'
  ) {
    throw new TypeError('Credentials must provide username and password strings.');
  }

  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);
}

export async function addProductsToCart(inventoryPage, productIds) {
  if (
    !Array.isArray(productIds) ||
    productIds.length === 0 ||
    productIds.some((productId) => typeof productId !== 'string' || productId.trim() === '')
  ) {
    throw new TypeError('Product IDs must be a non-empty array of non-empty strings.');
  }

  for (const productId of productIds) {
    await inventoryPage.addProduct(productId);
  }
}

export async function captureScreenshot(page, testInfo, name = 'failure') {
  const safeName = name.replace(/[^a-z0-9-_]/gi, '-');
  const safeTitle = testInfo.titlePath.join('-').replace(/[^a-z0-9-_]/gi, '-');
  const outputDirectory = path.join(SCREENSHOTS_DIRECTORY, testInfo.project.name);
  const screenshotPath = path.join(
    outputDirectory,
    `${safeTitle}-${safeName}-retry-${testInfo.retry}.png`,
  );

  await mkdir(outputDirectory, { recursive: true });
  await page.screenshot({ path: screenshotPath, fullPage: true });
  await testInfo.attach(`${safeName} screenshot`, {
    path: screenshotPath,
    contentType: 'image/png',
  });

  return screenshotPath;
}
