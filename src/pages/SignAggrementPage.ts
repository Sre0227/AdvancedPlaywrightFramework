import {Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class SignAggrementPage extends BasePage {

    constructor(page:Page){
        super(page)
    }

    chbx_First = () => this.page.getByRole('checkbox').first()
    chbx_Second = () => this.page.getByRole('checkbox').nth(1)
    btn_SignLoanAgreement = () => this.page.getByRole("button",{name : 'Sign Loan Agreement and Consent to Electronic Communications'});

    public async clickSignAgreement() {
        
        await this.elementUtil.clickOnEementWithOutDetached(this.chbx_First(),50000)
        await this.elementUtil.clickOnEementWithOutDetached(this.chbx_Second(),50000)
        await this.elementUtil.clickOnEementWithOutDetached(this.btn_SignLoanAgreement(),50000)
        
    // // First checkbox
    // await page.locator('div.self-start', {
    //     hasText: 'Consent to Electronic Communications'}).locator('input[type="checkbox"]').check();


    // // Second checkbox
    // await page.locator('div.flex.items-center')
    //     .filter({ hasText: 'affix your electronic signature' })
    //     .locator('input[type="checkbox"]')
    //     .check();

    //await page.getByRole("button",{name : 'Sign Loan Agreement and Consent to Electronic Communications'}).click()

    }

}