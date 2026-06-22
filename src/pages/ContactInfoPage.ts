import {Page,Locator,expect} from "@playwright/test"
import { BasePage } from "./BasePage"

export class ContactInfoPage extends BasePage{
    //readonly yourContactInfo : Locator
    //readonly mobileNumber : Locator
    //readonly gmail : Locator
    //readonly btn_ContinurToVersification : Locator
    //readonly loadingSpinner : Locator
    //readonly otpFields:Locator[]
    //readonly btn_Verify : Locator

    constructor(page:Page){
        super(page)
        //this.yourContactInfo = page.locator('')
        //this.mobileNumber = page.locator('[name="phone"]')
        //this.gmail = page.locator('[name="email"]')
        //this.btn_ContinurToVersification = page.getByRole("button",{name:"Continue to Verification"})
        //this.loadingSpinner = page.locator('.loading-spinner')
        // ── Build OTP field locators in constructor ──         
        // this.otpFields = Array.from({ length: 6 }, (_, i) =>
        //     page.getByLabel(`Please enter OTP character ${i + 1}`)         
        // )
        //this.btn_Verify = page.getByRole('button', { name: 'Verify' })
    }

    yourContactInfo = ()=> this.page.locator('')
    mobileNumber = ()=> this.page.locator('[name="phone"]')
    gmail = ()=>this.page.locator('[name="email"]')
    btn_ContinurToVersification = ()=>this.page.getByRole("button",{name:"Continue to Verification"})
    loadingSpinner = ()=> this.page.locator('.loading-spinner')

    otpFields = () => Array.from({ length: 6 }, (_, i) =>
        this.page.getByLabel(`Please enter OTP character ${i + 1}`))
    btn_Verify = ()=>this.page.getByRole('button', { name: 'Verify' })


    

    public async fillContactDetails(){

        await this.elementUtil.enterText(this.mobileNumber(),this.generateRandomPhoneNum(),15000)
        await this.elementUtil.enterText(this.gmail(),this.generateRandomEmail(),15000)
        await this.elementUtil.clickOnEement(this.btn_ContinurToVersification(),50000)
    }

    // public async enterOTP(){
    //     const otp = '123456';
    //     for (let i = 0; i < otp.length; i++) {
    //         await this.elementUtil.enterTextWithOutWait(this.otpFields[i],otp.charAt(i),15000);
    //     }
    //     await this.elementUtil.waitForHidden(this.loadingSpinner)
    //     //await this.elementUtil.clickOnEement(this.btn_Verify,70000)
    // }
    public async enterOTP() {
        const otp = '123456';
        const fields = this.otpFields(); // call once to get the array
        for (let i = 0; i < otp.length; i++) {
            await this.elementUtil.enterTextWithOutWait(fields[i], otp.charAt(i), 15000);
        }
        await this.elementUtil.waitForHidden(this.loadingSpinner())
        if(await this.elementUtil.isDisplayed(this.btn_Verify(),70000)){
            await this.elementUtil.clickOnEement(this.btn_Verify(),70000)
        }

    }


    readonly phoneNumbers ="91335386,57130603,42344993,91972571,34767460,34767440,40459071,85752968,50447547,40495573,87226739,71629879,71939816,32351032,31345113,42420984,32180213,42435437,31324629,91937402,42445809,94926496,25662666,61256266,34120911,65066714,55974558,60732332,51826103,80437234,81344562,46324307,71920463,40529381,85941549,86223549,63137147,83122105,61543425,30474574,27920185,30184270,68121748,86225950,83232458,90140200,36079795,41232690,90895539,41935988,56254623,51826126,43453512,60282539,24827085,62661840,74729380,68225347,30145327,75430742,64666511,44589515,31830206,43054162,40529554,60856174,22428646,40132143,71448563,21481406,28181018,76322008,73724208,71469683,42458759,60930061,27278606,90339279,20928411,28176036,35238951,41221282,61448983,83031352,74023939,77222814,62653983,81738285,41063547,50563496,70158711,86029490,33127626,72437489,41332485,21391564,94928835,25626909,57462150,98420764,40529553,97942934,30228146,26738004,76523994,20259617,81578096,47827335,61631938,24857956,81897503,74046300"

    public generateRandomPhoneNum():string{

    const numberArray=this.phoneNumbers.split(",")
    // Pick a random number from the array
    const randomIndex = Math.floor(Math.random() * numberArray.length)
    const randomNumber = numberArray[randomIndex]
    // Generate 2 random digits (00-99)
    const randomDigits = Math.floor(Math.random() * 100).toString().padStart(2, "0")

    // Append and return as string
    return randomNumber + randomDigits

    }

    public  generateRandomEmail(): string {
    // Generate 4 random digits (0000-9999)
    const random4Digits = Math.floor(Math.random() * 10000).toString().padStart(4, "0")

    // Return the email string
    return `sreenath.gudia+qa${random4Digits}@lendingpoint.com`
    }


}