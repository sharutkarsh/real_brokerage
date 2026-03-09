import { test } from '@playwright/test';
import { RealPage } from '../pages/realPage';
import { realData } from '../data/realData';


test.describe('real Sign up', () => {
  let realPage: RealPage;

  test.beforeEach(async ({ page }) => {
    realPage = new RealPage(page);
    await realPage.goto();
  });

  test('8-step checkout flow', async () => {
    await test.step('Login with valid credentials', async () => {
      await realPage.verify_join_real_button_and_click();
      await realPage.begin_agent_signup_process();
      
    });
  });
});
