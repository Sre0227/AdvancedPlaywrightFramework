import {expect,Locator,Page} from "@playwright/test"

//export const DEFAULT_ACTION_TIMEOUT_MS = 50_000;
export type Flex= string | Locator;

export class UtilElementLocator {
    private readonly page:Page

    constructor(page:Page){
        this.page=page;
    }

    private getLocator(elementLocator:Flex):Locator{

        return typeof elementLocator === 'string' ? this.page.locator(elementLocator) : elementLocator
    }

    async clickOnEement(elementLocator:Flex,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        //await elemnt.waitFor()
        await expect(elemnt).toBeVisible();
        await elemnt.click({timeout})
        await elemnt.waitFor({ state: 'detached' });
        this.waitForPageLoad()
    }

    async isDisplayed(elementLocator:Flex,timeout:number):Promise<boolean>{
        const elemnt=this.getLocator(elementLocator)
        return elemnt.isDisabled({timeout}) 
    }

    async clickOnEementWithOutDetached(elementLocator:Flex,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        //await elemnt.waitFor()
        await expect(elemnt).toBeVisible();
        await elemnt.click({timeout})
        this.waitForPageLoad()
    }

    async doubleClickOnEement(elementLocator:Flex,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await elemnt.dblclick({timeout})
        this.waitForPageLoad()
    }

    async enterText(elementLocator:Flex,textToEnter:string,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await elemnt.waitFor()
        await expect(elemnt).toBeVisible();
        await elemnt.fill(textToEnter,{timeout})
    }

    async enterTextWithOutWait(elementLocator:Flex,textToEnter:string,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await expect(elemnt).toBeVisible();
        await elemnt.fill(textToEnter,{timeout})
    }

    async selectBytext(elementLocator:Flex,optionToSelect:string,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await elemnt.waitFor()
        await elemnt.selectOption(optionToSelect,{timeout})
    }

    async selectByValue(elementLocator:Flex,value:string):Promise<void>{
        const element=this.getLocator(elementLocator)
        await element.waitFor()
        await element.selectOption({value})
    }

    async isChecked(elementLocator:Flex):Promise<boolean>{
        const element=this.getLocator(elementLocator)
        return await element.isChecked()
    }

//-------------waits--------------
    async waitForVisible(elementLocator:Flex,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await expect(elemnt).toBeVisible({timeout})
    }

    async waitFortoBeEnabled(elementLocator:Flex,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await expect(elemnt).toBeEnabled({timeout})
    }

    async waitForHidden(elementLocator:Flex,timeout:number):Promise<void>{
        const elemnt=this.getLocator(elementLocator)
        await expect(elemnt).toBeHidden({timeout})
    }

    async waitForPageLoad():Promise<void>{
        await this.page.waitForLoadState('domcontentloaded')
        await this.page.waitForLoadState('networkidle').catch(()=>{

        })
    }

    

}