 
import { Page, Locator } from "@playwright/test";

export class LeadPage {
    readonly page: Page;
    readonly addLeadButton: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.addLeadButton = page.locator("//img[@src='themes/softed/images/btnL3Add.gif']");

        this.lastName = page.locator( "//td[contains(normalize-space(.),'Last Name')]/following-sibling::td[1]//input");

        this.company = page.locator("//td[contains(normalize-space(.),'Company')]/following-sibling::td[1]//input");

        this.saveButton = page.locator("//input[@title='Save [Alt+S]']").first();
    }

    async openCreateLeadForm() {
        await this.addLeadButton.click();
    }

    async createLead(lastName: string, company: string) {
        await this.lastName.fill(lastName);
        await this.company.fill(company);
        await this.saveButton.first().click();
    }
}
