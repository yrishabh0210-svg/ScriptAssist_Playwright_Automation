 
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.username = page.locator("//input[@name='user_name']");
        this.password = page.locator("//input[@name='user_password']");
        this.loginButton = page.locator("//input[@id='submitButton']");
    }

    async login(userName: string, userPassword: string) {
        await this.username.fill(userName);
        await this.password.fill(userPassword);
        await this.loginButton.click();
    }


    
}
