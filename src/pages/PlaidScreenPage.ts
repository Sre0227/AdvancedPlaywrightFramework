import {Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class PlaidScreen extends BasePage{

    constructor(page : Page){
        super(page)
    }

    connectBankAccount = () => this.page.getByRole("button", { name: "Connect Bank Account" })
    plaidFrame = () => this.page.frameLocator('#plaid-link-iframe-1')
    continueWithoutPhoneNumber = () => this.plaidFrame().getByText('Continue without phone number')
    plaidBankSearch = ()=>this.plaidFrame().locator('#search-input-input');

    bankOption = ()=>this.plaidFrame().getByText('First Platypus Bank', { exact: true });
    plaidBankName = ()=>this.plaidFrame().locator('button[aria-label="First Platypus Bank"]');
    usernameField = ()=>this.plaidFrame().locator('#aut-input-0-input');
    passwordField = ()=>this.plaidFrame().locator('#aut-input-1-input');
    btn_Submit = ()=>this.plaidFrame().getByText('Submit');
    chbx_BankAccountType = ()=>this.plaidFrame().locator("//div[contains(text(),'Checking')]/ancestor::div[2]/preceding-sibling::div//input[@type='checkbox']");
    btn_Continue = ()=>this.plaidFrame().getByText('Continue');
    btn_Allow = ()=>this.plaidFrame().locator('button span.Thr-Button-Text', { hasText: 'Allow' });
    btn_FinishWithOutSaving = ()=>this.plaidFrame().getByText('Finish without saving');

    public async clickOnConnectBank(){
    
        await this.elementUtil.clickOnEementWithOutDetached(this.connectBankAccount(),50000)
        
    }

    public async clickOnContinueWithoutPhoneNumber(){
        //   await expect(plaidFrame.getByText('Continue without phone number')).toBeVisible();
//   await plaidFrame.getByText('Continue without phone number').click();

        await this.elementUtil.clickOnEement(this.continueWithoutPhoneNumber(),50000)
        
    }

    public async searchAndSelectBank(){
        //   const searchInput = plaidFrame.locator('#search-input-input');
//   await expect(searchInput).toBeVisible();
//   await searchInput.fill("First Platypus Bank");

        await this.elementUtil.enterText(this.plaidBankSearch(),"First Platypus Bank",15000)
        await this.elementUtil.clickOnEementWithOutDetached(this.bankOption(),50000)
        await this.elementUtil.clickOnEementWithOutDetached(this.plaidBankName(),50000)

//   const bankOption = plaidFrame.getByText('First Platypus Bank', { exact: true });
//   await expect(bankOption).toBeVisible();
//   await bankOption.click();

  //await plaidFrame.locator('button[aria-label="First Platypus Bank"]').click();
  
        
    }

    public async enterLoginDetails(){
        //   const usernameField = plaidFrame.locator('#aut-input-0-input');
//   await expect(usernameField).toBeVisible();
//   await usernameField.fill("user_custom")

//   const passwordField = plaidFrame.locator('#aut-input-1-input');
//   await expect(passwordField).toBeVisible();
//   await passwordField.fill('{"override_accounts":[{"starting_balance":23630,"type":"depository","subtype":"checking","identity":{"names":["John Smith"]}}, {"starting_balance":25215,"type":"depository","subtype":"savings","identity":{"names":["John Smith"]}}]}')

//   await expect(plaidFrame.getByText('Submit')).toBeVisible();
//   await plaidFrame.getByText('Submit').click()

        await this.elementUtil.enterText(this.usernameField(),"user_custom",15000)
        await this.elementUtil.enterText(this.passwordField(),'{"override_accounts":[{"starting_balance":23630,"type":"depository","subtype":"checking","identity":{"names":["John Smith"]}}, {"starting_balance":25215,"type":"depository","subtype":"savings","identity":{"names":["John Smith"]}}]}',15000)
        await this.elementUtil.clickOnEement(this.btn_Submit(),50000)
        
        
    }

    public async selectBankType(){
        await this.elementUtil.clickOnEementWithOutDetached(this.chbx_BankAccountType(),50000)
        await this.elementUtil.clickOnEement(this.btn_Continue(),50000)
        await this.elementUtil.clickOnEement(this.btn_Allow(),50000)
        await this.elementUtil.clickOnEement(this.btn_FinishWithOutSaving(),50000)
        //await plaidFrame.locator("//div[contains(text(),'Checking')]/ancestor::div[2]/preceding-sibling::div//input[@type='checkbox']").check();
  
//   await expect(plaidFrame.getByText('Continue')).toBeVisible();
//   await plaidFrame.getByText('Continue').click()

  
  //await plaidFrame.locator('button span.Thr-Button-Text', { hasText: 'Allow' }).click();

  
  //await plaidFrame.getByText('Finish without saving').click()
    }












  



  

}