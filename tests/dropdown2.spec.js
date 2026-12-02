import {test,expect} from '@playwright/test'
    test ("dropdown" ,async ({page})=>{

        await page.goto("https://testautomationpractice.blogspot.com/")


        // await page.locator('#country').selectOption("France")


        // await page.locator("#country").selectOption({label:"United Kingdom"})


        // await page.locator('#country').selectOption({index:3})
        // await page.locator('#country').selectOption({index:2})


        // const dropdown = await page.locator('#country').textContent();
        // console.log(dropdown);


        const dropdownOptions = await page.$$("#country option")
         for(let options of dropdownOptions){
            const value = await options.textContent(); 
            if(value.includes("France")){
                await page.selectOption("#country", value)
                break;
            } 
         }   

        await page.waitForTimeout(5000)
    }) 
