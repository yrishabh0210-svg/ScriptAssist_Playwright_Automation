
import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
import { LeadPage } from '../Pages/LeadPage';

test('TC_001 - Verify valid login', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await page.goto('http://localhost:8888/index.php?action=index&module=Home');

    await loginPage.login("admin", "Abcd@123");

    await expect(page).toHaveURL(
        "http://localhost:8888/index.php?action=index&module=Home");

    await homePage.OpenLead();

    await expect(page).toHaveURL(
        "http://localhost:8888/index.php?module=Leads&action=index");

    await homePage.OpenOrgnaization();

    await expect(page).toHaveURL("http://localhost:8888/index.php?module=Accounts&action=index");

    await homePage.OpenContects();

    await expect(page).toHaveURL("http://localhost:8888/index.php?module=Contacts&action=index");

    await homePage.OpenOppertunites();

    await expect(page).toHaveURL("http://localhost:8888/index.php?module=Potentials&action=index");

    await homePage.OpenProduct();

    await expect(page).toHaveURL("http://localhost:8888/index.php?module=Products&action=index");
});


test('TC_002 - Verify Lead Creation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const leadPage = new LeadPage(page);

    await page.goto('http://localhost:8888/index.php?action=index&module=Home');

    await loginPage.login("admin", "Abcd@123");

    await homePage.OpenLead();

    await leadPage.openCreateLeadForm();

    await leadPage.createLead("Yadav","Think Future Technologies");

});
