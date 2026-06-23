import {Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class RepaymenetPage extends BasePage {

    constructor(page:Page){
        super(page)
    }

    btn_SetUpAutoPay = () => this.page.getByRole("button",{name :'Set Up Autopay'});
    connectBankAccount = () => this.page.getByRole("button", { name: "Connect Bank Account" })    

    public async clickOnSetupAutoPay() {

        await this.elementUtil.waitForHidden(this.connectBankAccount(),50000)
        await this.elementUtil.clickOnEement(this.btn_SetUpAutoPay(),50000)
        
        //await page.getByRole("button",{name :'Set Up Autopay'}).click()
    
    }

}