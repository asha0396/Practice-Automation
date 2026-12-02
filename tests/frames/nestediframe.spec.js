import{test,expect} from '@playwright/test'
test ('nested', async  ({page})=>{


    await page.goto("https://www.dezlearn.com/nested-iframes-example/")

const parent_iframe= page.frameLocator('iframe[id="parent_iframe"]');
await parent_iframe.getByRole('button',{name:"Click Here"}).click();

const childframe=parent_iframe.frameLocator('iframe[id="iframe1"]');
await childframe.getByRole('button',{name:"Click Here"}).click();


    await page.waitForTimeout(3000)

})
