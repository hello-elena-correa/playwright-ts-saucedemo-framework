import { Page, Locator } from "@playwright/test";

export class InventoryPage {

    readonly inventoryTitle: Locator;
    readonly productImages: Locator;

    constructor(private page: Page) {
        this.inventoryTitle = page.locator('[data-test="title"]');
        this.productImages = page.locator('img.inventory_item_img');
    }

    async getProductImageUrls(): Promise<string[]> {
        const totalImages = await this.productImages.count();
        console.log('totalImages:', totalImages);
        const urls: string[] = [];
        for (let i = 0; i < totalImages; i++) {
            const image = this.productImages.nth(i);
            const src = await image.getAttribute('src')
            if (src === null) {
                throw new Error('src attribute is not present on image');
            } else {
                urls.push(src);
            }
        }
        return urls;
    }
}