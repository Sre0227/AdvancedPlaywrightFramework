import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage'

export class GetStartedPage extends BasePage {
  // readonly firstname: Locator
  // readonly lastname: Locator
  // readonly desiredloanamount: Locator
  // readonly loanPurpose : Locator
  // readonly btn_continueToContactInfo : Locator

  constructor(page: Page) {
    super(page)
    //this.firstname = page.locator(`//input[@name='firstName']`);
    //this.lastname = page.locator(`//input[@name='lastName']`);
    //this.desiredloanamount = page.locator(`//input[@name='desiredLoanAmount']`);
    //this.loanPurpose = page.locator(`select[aria-hidden="true"]`)
    //this.btn_continueToContactInfo = page.getByRole("button",{name :'Continue to Contact Information'});

  }

  firstname = () =>this.page.locator(`//input[@name='firstName']`);
  lastname = ()=>this.page.locator(`//input[@name='lastName']`);
  desiredloanamount = ()=>this.page.locator(`//input[@name='desiredLoanAmount']`);
  loanPurpose = ()=>this.page.locator(`select[aria-hidden="true"]`)
  btn_continueToContactInfo = () =>this.page.getByRole("button",{name :'Continue to Contact Information'});


  public async navigateToApplicationURL(applicationURL: string) {
    await this.navigateTOURL(applicationURL)
  }

  public async fillGetStatredPageDetails(firstNamevalue:string, lastNameValue:string, desiredloanamountValue:string) {
    await this.elementUtil.enterText(this.firstname(), firstNamevalue, 15000)
    await this.elementUtil.enterText(this.lastname(), lastNameValue, 15000)
    await this.elementUtil.enterText(this.desiredloanamount(), desiredloanamountValue, 15000)
    await this.elementUtil.selectByValue(this.loanPurpose(),"Home improvement")
    await this.elementUtil.clickOnEement(this.btn_continueToContactInfo(),50000)
  }
}
