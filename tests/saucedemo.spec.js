import {test, expect} from '@playwright/test';

test ("practice" , async ({page})=>{

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder("Username").fill('problem_user')
    await page.getByPlaceholder("Password").fill('secret_sauce')
    await page.locator('#login-button').click()

await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
console.log('suncessfully run')
await page.getByText("Sauce Labs Fleece Jacket")
await page.locator("#add-to-cart-sauce-labs-backpack").click();
// await page.locator("#add-to-cart-sauce-labs-bike-light").click();
await page.locator("#add-to-cart-sauce-labs-fleece-jacket").click();


    await page.waitForTimeout(7000)
});