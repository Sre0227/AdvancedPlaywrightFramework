import {Locator,Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class AboutYouPage extends BasePage {

    constructor(page:Page){
        super(page)
    }

    dateOfBirth = (): Locator => this.page.locator('input[name="dob"]');
    ssn = ()=> this.page.locator('input[name="ssn"]')
    btn_SeeYourOptions = ()=> this.page.getByRole("button",{name:"See Your Options"})
    loadingSpinner = ()=>this.page.locator('.loading-spinner')

    public async enterPersonalDeatils() {
        
        await this.elementUtil.enterText(this.dateOfBirth(),"02/28/1975",15000)
        await this.elementUtil.enterText(this.ssn(),"112223333",15000)
        await this.elementUtil.clickOnEement(this.btn_SeeYourOptions(),50000)
        await this.elementUtil.waitForHidden(this.loadingSpinner(),50000);
    
    }

}