import {test,ecpect} from '@playwright/test';
test('iframe' , async ({page})=>{

    await page.goto("https://demo.automationtesting.in/Frames.html")

    await page.getByText("Single Iframe").click();
    const frames=page.frameLocator('iframe[src="SingleFrame.html"]');
    await frames.getByRole('textbox').fill("shaik")

await page.getByText("Iframe with in an Iframe").click();
const parent_iframe = page.frameLocator('iframe[src="MultipleFrames.html"]');
const childframe=parent_iframe.frameLocator('iframe[src="SingleFrame.html"]');
await childframe.getByRole('textbox').fill("Asha");
     

    await page.waitForTimeout(5000)
})