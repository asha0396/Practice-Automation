import{test,expect} from '@playwright/test'
test('alerts' , async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")


//    page.on('dialog', async popup=>{
//     console.log(popup.message());
//     console.log(popup.type());
//     await popup.accept();

//    })
//     await page.getByRole('button', {name:"Simple Alert"}).click();


// page.on('dialog' , async popup=>{
//     await popup.accept();
//     // await popup.dismiss();
// })
// await page.getByRole('button' , {name:"Confirmation Alert"}).click();


page.on('dialog', async popup=>{
    await popup.accept("hi");
    // await popup.dismiss();
})
await page.getByRole('button' , {name:"Prompt Alert"}).click();


await page.waitForTimeout(5000)

})
