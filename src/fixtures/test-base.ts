import { test as base } from "@playwright/test";
import { GetStartedPage } from "../pages/GetStartedPage";
import { ContactInfoPage } from "../pages/ContactInfoPage";
import { Addresspage } from "../pages/Addresspage";
import { IncomePage } from "../pages/IncomePage";
import { AboutYouPage } from "../pages/AboutYouPage";
import { ConfirmOfferPage } from "../pages/ConfirmOfferPage";
import { LetsGoPage } from "../pages/LetsGoPage";
import { PlaidScreen } from "../pages/PlaidScreenPage";
import { RepaymenetPage } from "../pages/RepaymenetPage";
import { ReviewLoanDetailsPage } from "../pages/ReviewLoanDetailsPage";
import { SignAggrementPage } from "../pages/SignAggrementPage";
 
type Pages = {
    getStartedPage: GetStartedPage;
    contactInfoPage: ContactInfoPage;
    addressPage: Addresspage;
    incomePage: IncomePage;
    aboutYouPage: AboutYouPage;
    confirmOfferPage: ConfirmOfferPage;
    letsGoPage: LetsGoPage;
    plaidScreenPage: PlaidScreen;
    rePaymentPage: RepaymenetPage;
    reviewLoanDetailsPage: ReviewLoanDetailsPage;
    signAggrementPage: SignAggrementPage;
};
 
export const test = base.extend<Pages>({
    getStartedPage:     ({ page }, use) => use(new GetStartedPage(page)),
    contactInfoPage:    ({ page }, use) => use(new ContactInfoPage(page)),
    addressPage:        ({ page }, use) => use(new Addresspage(page)),
    incomePage:         ({ page }, use) => use(new IncomePage(page)),
    aboutYouPage:       ({ page }, use) => use(new AboutYouPage(page)),
    confirmOfferPage:   ({ page }, use) => use(new ConfirmOfferPage(page)),
    letsGoPage:         ({ page }, use) => use(new LetsGoPage(page)),
    plaidScreenPage:    ({ page }, use) => use(new PlaidScreen(page)),
    rePaymentPage:      ({ page }, use) => use(new RepaymenetPage(page)),
    reviewLoanDetailsPage: ({ page }, use) => use(new ReviewLoanDetailsPage(page)),
    signAggrementPage:  ({ page }, use) => use(new SignAggrementPage(page)),
});
 
export { expect } from "@playwright/test";