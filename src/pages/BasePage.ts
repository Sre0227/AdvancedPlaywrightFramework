import { Page } from "@playwright/test"
import { UtilElementLocator } from "../utils/UtilElementLocator"

export abstract class BasePage {
    protected readonly page: Page
    protected readonly elementUtil: UtilElementLocator

    constructor(page: Page) {
        this.page = page
        this.elementUtil = new UtilElementLocator(page)
    }

    async navigateTOURL(url:string): Promise<void> {
        await this.page.goto(url);
        await this.elementUtil.waitForPageLoad();
    }
}

