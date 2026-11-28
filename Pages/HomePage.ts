 import { Page, Locator } from "@playwright/test";

export class HomePage {

    readonly page: Page;
    readonly homeMenu: Locator;
    readonly ClendarMenu: Locator;
    readonly leadMenu: Locator;
    readonly orgnaizationMenu: Locator;
    readonly contectMenu: Locator;
    readonly oppertunitesMenu: Locator;
    readonly productMenu: Locator;

    constructor(page: Page) {

        this.page = page;

        this.homeMenu = page.locator("//a[@href='index.php?action=index&module=Home']");

        this.ClendarMenu = page.locator("//a[@href='index.php?module=Calendar&action=index']");

        this.leadMenu = page.locator("//a[@href='index.php?module=Leads&action=index']");

        this.orgnaizationMenu = page.locator("//a[@href='index.php?module=Accounts&action=index']");

        this.contectMenu = page.locator("//a[@href='index.php?module=Contacts&action=index']");

        this.oppertunitesMenu = page.locator("//a[@href='index.php?module=Potentials&action=index']");

        this.productMenu = page.locator("//a[@href='index.php?module=Products&action=index']");
    }

    async OpenLead() {
        await this.leadMenu.click();
    }

    async OpenOrgnaization() {
        await this.orgnaizationMenu.click();
    }

    async OpenContects() {
        await this.contectMenu.click();
    }

    async OpenOppertunites() {
        await this.oppertunitesMenu.click();
    }

    async OpenProduct() {
        await this.productMenu.click();
    }







    
}


