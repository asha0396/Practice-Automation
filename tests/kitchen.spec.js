import {test, expect} from '@playwright/test';

test ("practice" , async ({page})=>{

    await page.goto("https://peddamamaskitchen.netlify.app/login")
 await page.getByPlaceholder('Enter username').fill('demo');
 await page.getByPlaceholder('Enter password').fill('test123');
 await page.getByRole('button',{name:'Sign In'}).click();

    await page.waitForTimeout(5000)
});