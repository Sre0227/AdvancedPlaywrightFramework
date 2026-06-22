import {Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class ReviewLoanDetailsPage extends BasePage {

    constructor(page:Page){
        super(page)
    }

    btn_ContinueToLoanAgreement = () => this.page.getByRole("button",{name :'Continue to Loan Agreement'});
    

    public async clickOnLoanAgreement() {
        
        await this.elementUtil.clickOnEement(this.btn_ContinueToLoanAgreement(),50000)
        
        //await page.getByRole("button",{name :'Continue to Loan Agreement'}).click()
    
    }

}