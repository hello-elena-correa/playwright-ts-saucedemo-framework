import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { USERS } from '../../data/users.js';
import { MESSAGES } from '../../data/messages.js'
import { IMAGES } from '../../data/images.js'

let inventoryPage: InventoryPage;
let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    inventoryPage = new InventoryPage(page);
});

test.describe("Inventory - Products", () => {
    test("All product images are the same", async ({ }) => {
        await loginPage.login(USERS.problem.username, USERS.problem.password);

        const allProductImageUrls = await inventoryPage.getProductImageUrls();
        const firstImageUrl = allProductImageUrls[0];
        let allImagesAreEqual = true;

        for (let i = 1; i < allProductImageUrls.length; i++) {
            if (firstImageUrl !== allProductImageUrls[i]) {
                allImagesAreEqual = false;
                break;
            }
        }

        expect(allImagesAreEqual).toBe(true);
    });

    test("Inventory page takes over 2 seconds to load", async ({ page }) => {
        loginPage = new LoginPage(page);
        const loginTimestamp: number = Date.now();
        await loginPage.login(USERS.perf_glitch.username, USERS.perf_glitch.password);

        inventoryPage = new InventoryPage(page);
        await expect(inventoryPage.inventoryTitle).toBeVisible();
        const inventoryTimestamp: number = Date.now();
        const totalTimestamp = inventoryTimestamp - loginTimestamp;
        expect(totalTimestamp).toBeGreaterThan(2000);
    });

    test("An error message appears when products sorting is failing", async ({ page }) => {
        await loginPage.login(USERS.error.username, USERS.error.password);

        await expect(inventoryPage.inventoryTitle).toBeVisible();

        let dialogsShown = 0;
        page.on('dialog', async dialog => {
            dialogsShown++;
            expect(dialog.message()).toBe(MESSAGES.sorting.error);
            await dialog.accept();
        });

        const sortingValues: string[] = ['az', 'za', 'lohi', 'hilo'];

        for (const value of sortingValues) {
            await inventoryPage.selectSortingOption(value);
            console.log(`Dialog shown for ${value}`);
        }

        expect(dialogsShown).toBe(4);
    });

    test("Visual user displays an incorrect backpack image", async ({ page }) => {
        await loginPage.login(USERS.visual.username, USERS.visual.password);

        await expect(inventoryPage.inventoryTitle).toBeVisible();

        expect(await inventoryPage.getBackpackImageSrc()).toBe(IMAGES.inventory.dog)
    })
});
