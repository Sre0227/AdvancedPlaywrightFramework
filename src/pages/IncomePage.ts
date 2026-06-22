import {Page,Locator} from "@playwright/test"
import { BasePage } from "./BasePage"

export class IncomePage extends BasePage{

    constructor(page : Page){
        super(page)
    }

    yearlyIncome = ()=> this.page.locator('input[name="annualIncome"]')
    incomeType = ()=> this.page.locator('select[aria-hidden="true"]')
    btn_continueToAboutyou = ()=> this.page.getByRole("button",{name:"Continue to About You"})

    public async enterIncomeDetails(){

        await this.yearlyIncome().waitFor({ state: 'visible' });
        await this.elementUtil.enterText(this.yearlyIncome(),"80000",15000)
        await this.elementUtil.selectByValue(this.incomeType(),"Other")
        await this.elementUtil.clickOnEement(this.btn_continueToAboutyou(),50000)

        // await annualIncome.waitFor({ state: 'visible' });
        // await annualIncome.clear();
        // await annualIncome.fill('80000');

        //await page.locator('select[aria-hidden="true"]').selectOption("Other")
        //await page.getByRole("button",{name:"Continue to About You"}).click()

    }


}