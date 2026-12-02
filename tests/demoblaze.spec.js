import {test, expect} from '@playwright/test'
test('practice' , async ({page})=>{

    await page.goto('https://demoblaze.com/')

    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('ashashaik')
    await page.locator('#loginpassword').fill('Asha@1996')
    await page.getByRole('button',{name:'Log in'}).click();

    await page.locator('#logout2').click();
    await page.waitForTimeout(5000)
})