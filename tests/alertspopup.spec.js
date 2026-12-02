import{test,expect}  from "@playwright/test";
test ('popup', async   ({page})=>{


await page.goto("https://vinothqaacademy.com/alert-and-popup/");

// await page.getByRole("link",{name:"Home"}).click();
// await page.getByRole("link",{name:"Tutorials"}).click();
// await page.getByRole("link",{name:"Free Complete QA Video Courses"}).click();

page.on('dialog',async popup=>{
   
    // console.log(popup.type());
    //    await popup.accept();

    //  await popup.accept();
      // await popup.dismiss();

    // console.log(popup.message("hi"));            //no need
    
    await popup.accept("Yes");
    // await popup.dismiss("no");
  
    
    })


// await page.getByRole("button" , {name:"Alert Box"}).first().click();
// await page.getByRole("button", {name:"Confirm Alert Box"}).click();
await page.getByRole("button",{name:"Prompt Alert Box"}).click();

    await page.waitForTimeout(10000);
})
