import {Locator,Page} from "@playwright/test"
import { BasePage } from "./BasePage"

export class LetsGoPage extends BasePage {

    constructor(page:Page){
        super(page)
    }

    btn_LetsGo = ()=> this.page.getByRole("button",{name:"Let’s Go"})

    public async clickOnLetsGo() {
    
        await this.elementUtil.waitForVisible(this.btn_LetsGo(),15000)
        await this.elementUtil.waitFortoBeEnabled(this.btn_LetsGo())
        await this.elementUtil.clickOnEement(this.btn_LetsGo(),50000)
    
    }

}