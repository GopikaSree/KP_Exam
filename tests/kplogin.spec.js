
import { test, expect } from '@playwright/test';
import { kploginpage } from "../pages/kploginpage";

test.describe('Kerala Property Verification', () =>
{
test.beforeEach(async ({ page }) => {
    await page.goto('https://keralaproperty.in/member/register/');
});

test('Verify title', async ({ page }) => {
    // await expect(page).toHaveTitle(
    //     "Real Estate WebSite in Kerala-Buy,Sell,Rent|Kerala Property"
    // );
        await expect(page).toHaveTitle(
        "Kerala Real Estate Website | Kerala Property"
    );
});

test('Create Account', async ({ page }) => {

    const loginpage = new kploginpage(page);
    await loginpage.createaccount();
    await page.waitForTimeout(5000)
});
});
