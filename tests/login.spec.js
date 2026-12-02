import{test,expect} from '@playwright/test';
test ('login' , async    ({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");


await page.locator('#username').fill("rahulshettyacademy");
await page.locator("#password").fill("Learning@830$3mK2");


    await page.waitForTimeout(3000)


    
})