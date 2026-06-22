import { test } from "@playwright/test"
import { GetStartedPage } from "../pages/GetStartedPage"
import { ContactInfoPage } from "../pages/ContactInfoPage"
import { Addresspage } from "../pages/Addresspage";
import { IncomePage } from "../pages/IncomePage";
import { AboutYouPage } from "../pages/AboutYouPage"
import { ConfirmOfferPage } from "../pages/ConfirmOfferPage"
import { LetsGoPage } from "../pages/LetsGoPage"
import {PlaidScreen} from "../pages/PlaidScreenPage"
import { RepaymenetPage } from "../pages/RepaymenetPage";
import { ReviewLoanDetailsPage } from "../pages/ReviewLoanDetailsPage";
import { SignAggrementPage } from "../pages/SignAggrementPage";

test.describe('userJourney',()=>{
    let getStartedPage: GetStartedPage;
    let contactInfoPage: ContactInfoPage;
    let addressPage: Addresspage;
    let incomePage : IncomePage
    let aboutYouPage : AboutYouPage
    let confirmOfferPage : ConfirmOfferPage;
    let letsGoPage : LetsGoPage;
    let plaidScreenPage : PlaidScreen
    let rePaymentPage : RepaymenetPage
    let reviewLoanDetailsPage : ReviewLoanDetailsPage
    let signAggrementPage : SignAggrementPage

    // test.beforeEach(async ({ page }) => {
    //     getStartedPage = new GetStartedPage(page);
    //     await getStartedPage.navigateToApplicationURL("https://qa-customerportal.lendingpoint.com/apply");
    // })

    test('Fill from in get started page', async ({page }) => {
        getStartedPage = new GetStartedPage(page)
        contactInfoPage = new ContactInfoPage(page)
        addressPage = new Addresspage(page)
        incomePage = new IncomePage(page)
        aboutYouPage = new AboutYouPage(page);
        confirmOfferPage = new ConfirmOfferPage(page)
        letsGoPage = new LetsGoPage(page)
        plaidScreenPage = new PlaidScreen(page)
        rePaymentPage = new RepaymenetPage(page)
        reviewLoanDetailsPage = new ReviewLoanDetailsPage(page)
        signAggrementPage = new SignAggrementPage(page)

        await getStartedPage.navigateToApplicationURL("https://int-customerportal.lendingpoint.com/apply")
        await getStartedPage.fillGetStatredPageDetails('John', 'Smith', '3000')
        await contactInfoPage.fillContactDetails()
        await contactInfoPage.enterOTP()
        await addressPage.enterAddressDeatils()
        await incomePage.enterIncomeDetails()
        await aboutYouPage.enterPersonalDeatils()
        await confirmOfferPage.clickOnConfirmOffer()
        await letsGoPage.clickOnLetsGo()
        await plaidScreenPage.clickOnConnectBank()
        await plaidScreenPage.clickOnContinueWithoutPhoneNumber()
        await plaidScreenPage.searchAndSelectBank()
        await plaidScreenPage.enterLoginDetails()
        await plaidScreenPage.selectBankType()
        await rePaymentPage.clickOnSetupAutoPay()
        //await page.pause()
        await reviewLoanDetailsPage.clickOnLoanAgreement()
        await signAggrementPage.clickSignAgreement()

        //await page.pause()
    })
})