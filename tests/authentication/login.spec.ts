import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { USERS } from '../../data/users.js';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
});

test.describe("Login", () => {
    test("Sucessful login with standard user", async ({ page }) => {
        await loginPage.login(USERS.standard.username, USERS.standard.password);
        inventoryPage = new InventoryPage(page);
        await expect(inventoryPage.inventoryTitle).toBeVisible();
        await expect(inventoryPage.inventoryTitle).toHaveText('Products');
    })

    test("Login using a locked user", async ({ }) => {
        await loginPage.login(USERS.locked_out.username, USERS.locked_out.password);
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toHaveText("Epic sadface: Sorry, this user has been locked out.")
    })

    test("Login using a problematic user", async ({ page }) => {
        await loginPage.login(USERS.problem.username, USERS.problem.password);
        inventoryPage = new InventoryPage(page);
        await expect(inventoryPage.inventoryTitle).toBeVisible();
        await expect(inventoryPage.inventoryTitle).toHaveText('Products');
    })

    



})