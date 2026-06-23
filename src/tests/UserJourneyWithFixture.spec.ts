import { test, expect } from "../fixtures/test-base";
import * as allure from "allure-js-commons"
 
test.describe('userJourney', () => {

    test.beforeEach(async ({ getStartedPage }) => {
        await getStartedPage.navigateToApplicationURL("https://qa-customerportal.lendingpoint.com/apply");
    })
 
    test.only('Userjourney_01', async ({
        getStartedPage,
        contactInfoPage,
        addressPage,
        incomePage,
        aboutYouPage,
        confirmOfferPage,
        letsGoPage,
        plaidScreenPage,
        rePaymentPage,
        reviewLoanDetailsPage,
        signAggrementPage
    }) => {
        //await getStartedPage.navigateToApplicationURL("https://int-customerportal.lendingpoint.com/apply")
        
        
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
        await reviewLoanDetailsPage.clickOnLoanAgreement()
        await signAggrementPage.clickSignAgreement()
    })
 
    test.only('Userjourney_02', async ({
        getStartedPage,
        contactInfoPage,
        addressPage,
        incomePage,
        aboutYouPage,
        confirmOfferPage,
        letsGoPage,
        plaidScreenPage,
        rePaymentPage,
        reviewLoanDetailsPage,
        signAggrementPage
    }) => {
        //await getStartedPage.navigateToApplicationURL("https://int-customerportal.lendingpoint.com/apply")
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
        await reviewLoanDetailsPage.clickOnLoanAgreement()
        await signAggrementPage.clickSignAgreement()
    })
})