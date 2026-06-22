import {Locator,Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class Addresspage extends BasePage {
    //readonly address : Locator
    //readonly city : Locator
    //readonly state : Locator
    //readonly zipCode : Locator
    //readonly btn_ContinueToIncome : Locator

    constructor(page:Page){
        super(page)
        //this.address = page.locator('[name="address"]');
        //this.city = page.locator('[name="city"]');
        //this.state = page.locator('select[aria-hidden="true"]');
        //this.zipCode = page.locator('[name="zipCode"]');
        //this.btn_ContinueToIncome = page.getByRole("button",{name:"Continue to Your Income"});
    }
    //address = ()=> this.page.locator('[name="address"]');

    address = (): Locator => this.page.locator('[name="address"]');
    city = ()=> this.page.locator('[name="city"]')
    state = ()=> this.page.locator('select[aria-hidden="true"]')
    zipCode = ()=>this.page.locator('[name="zipCode"]')
    btn_ContinueToIncome = ()=> this.page.getByRole("button",{name:"Continue to Your Income"})

    public async enterAddressDeatils() {
        await this.elementUtil.waitForVisible(this.address(),15000)
        await this.elementUtil.enterText(this.address(),"222333 Peachtree Place",15000)
        await this.elementUtil.enterText(this.city(),"Atlanta",15000)
        await this.elementUtil.selectBytext(this.state(),"GA",15000)
        await this.elementUtil.enterText(this.zipCode(),"30318",15000)
        await this.elementUtil.clickOnEement(this.btn_ContinueToIncome(),50000)
    }

}