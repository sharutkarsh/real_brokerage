import { Page, Locator, expect, test, TestInfo } from '@playwright/test';
import { realData } from '../data/realData';


export class RealPage {
    readonly page: Page;
    readonly testInfo: TestInfo;
    // Locators
    readonly joinRealBtn: Locator;
    readonly createAccountHeader: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly userName: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;

    readonly checkBox1: Locator;
    readonly checkBox2: Locator;
    readonly createAccountBtn: Locator;



    constructor(page: Page) {
        this.page = page;
        this.testInfo = test.info();
        // Locators
        this.joinRealBtn = page.locator('//p[contains(text(),"Join Real")]');
        this.createAccountHeader = page.locator('//p[contains(text(),"Create Account")]');

        this.firstName = page.locator('//input[@name="firstName"]');
        this.lastName = page.locator('//input[@name="lastName"]');
        this.userName = page.locator('//input[@name="username"]');
        this.email = page.locator('//input[@name="emailAddress"]');
        this.password = page.locator('//input[@name="password"]');
        this.confirmPassword = page.locator('//input[@name="confirmPassword"]');

        this.checkBox1 = page.locator('//input[@type="checkbox"]').first();
        this.checkBox2 = page.locator('//input[@type="checkbox"]').last();
        this.createAccountBtn = page.locator('//button[@type="submit"]');





    }

    private async takeScreenshot(name: string) {
        await this.testInfo.attach('02-login', {
            body: await this.page.screenshot({
                path: `screens/${name}.png`,
                fullPage: true,
            }),
            contentType: 'image/png',
        });
    }

    async goto() {
        await test.step('Navigate to SauceDemo homepage', async () => {
            await this.page.goto('/'); // uses baseURL from config
            await expect(this.page).toHaveURL('https://bolt.playrealbrokerage.com/login');
            await this.takeScreenshot('screens/01-goto.png');
        });
    }

    public async verify_join_real_button_and_click() {
        await test.step('Verify joion real button and click', async () => {
            await expect(this.joinRealBtn).toBeVisible();
            await this.joinRealBtn.click();
            await this.page.waitForLoadState("domcontentloaded", { timeout: 10000 });
            await expect(this.page).toHaveURL('https://app.playonereal.com/agent-signup');
            await this.takeScreenshot('screens/02-sign_up.png');
        });
    }

    public async begin_agent_signup_process() {
        await test.step('Begin the agent sign up process', async () => {

            await expect(this.createAccountHeader).toBeVisible();

            await expect(this.firstName).toBeEmpty();
            await this.firstName.fill(realData.firstName);
            await expect(this.firstName).toHaveValue(realData.firstName);

            await expect(this.lastName).toBeEmpty();
            await this.lastName.fill(realData.lastName);
            await expect(this.lastName).toHaveValue(realData.lastName);

            await expect(this.userName).toBeEmpty();
            await this.userName.fill(realData.username);
            await expect(this.userName).toHaveValue(realData.username);

            await expect(this.email).toBeEmpty();
            await this.email.fill(realData.email);
            await expect(this.email).toHaveValue(realData.email);

            await expect(this.password).toBeEmpty();
            await this.password.fill(realData.password);
            await expect(this.password).toHaveValue(realData.password);

            await expect(this.confirmPassword).toBeEmpty();
            await this.confirmPassword.fill(realData.password);
            await expect(this.confirmPassword).toHaveValue(realData.password);


            await this.checkBox1.click();
            await this.checkBox2.click()
            await this.takeScreenshot('screens/Form FIlled .png');


            await this.createAccountBtn.click()
            await this.page.waitForTimeout(10000);
            await expect(this.page).toHaveURL('https://app.playonereal.com/agent-onboarding', { timeout: 10000 });
            await this.takeScreenshot('screens/02-sign_up.png');

        });
    }



}