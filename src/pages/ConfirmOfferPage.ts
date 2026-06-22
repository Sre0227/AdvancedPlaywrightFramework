import {Locator,Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class ConfirmOfferPage extends BasePage {

    constructor(page:Page){
        super(page)
    }

    btn_ConfirmOffer = ()=> this.page.locator('button:has-text("Confirm Offer")')
    loadingSpinner = ()=>this.page.locator('[name="zipCode"]')

    public async clickOnConfirmOffer() {
    
        await this.elementUtil.waitForVisible(this.btn_ConfirmOffer(),150000)
        await this.elementUtil.waitFortoBeEnabled(this.btn_ConfirmOffer())
        await this.elementUtil.waitForPageLoad()
        await this.elementUtil.clickOnEement(this.btn_ConfirmOffer(),150000)
        await this.elementUtil.waitForHidden(this.loadingSpinner());

        //const confirmBtn = page.locator('button:has-text("Confirm Offer")');
  //await expect(confirmBtn).toBeVisible();
  //await expect(confirmBtn).toBeEnabled();
  //await confirmBtn.click();
    
    }

}