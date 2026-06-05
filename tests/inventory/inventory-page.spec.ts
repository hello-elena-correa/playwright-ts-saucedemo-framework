import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage.js'

let inventoryPage: InventoryPage;

test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
});

test.describe("Inventory - Products", () => {
    test("All product images are the same", async ({ page }) => {
        const allProductImageUrls = await inventoryPage.getProductImageUrls();
        const firstImageUrl = allProductImageUrls[0];
        let allImagesAreEqual = true;
        for (let i = 1; i <allProductImageUrls.length; i++) {
            if (firstImageUrl !== allProductImageUrls[i]) {
                allImagesAreEqual = false;
                break;
            }
        }

        expect(allImagesAreEqual).toBe(true);
    })
})