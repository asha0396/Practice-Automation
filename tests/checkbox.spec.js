import {test,ecpect} from '@playwright/test';
test('checkbox' , async ({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/")


// await page.getByText("Sunday").check();
// await page.getByRole('checkbox',{name:"Sunday"}).check();


// await page.getByText('Monday').check();
// await page.getByRole('checkbox',{name:"Monday"}).check();


// await page.getByText("Tuesday").check();
// await page.getByRole('checkbox',{name:"Tuesday"}).check();

// await page.getByText("Wednesday").check();
// await page.getByRole('checkbox',{name:"Wednesday"}).check();


// await page.getByText("Thursday").check();
// await page.getByRole('checkbox',{name:"Thursday"}).check();


// await page.getByText("Friday").check();
// await page.getByRole('checkbox',{name:"Friday"}).check();


// await page.getByText("Saturday").check();
// await page.getByRole("checkbox",{name:'Saturday'}).check();



// const checkbox = await page.locator('.form-check-input[type="checkbox"]');
// const count = await checkbox.count();
// console.log(count);
// for(let i=0; i < count; i++){ 
//     await checkbox.nth(i).check();
// }


const colourdropdownValue=page.locator('#colors')
const colordropdown = page.locator('#colors option')
const colordropdownCount = await colordropdown.count();
console.log(colordropdownCount);


const expectedcolors = "red"
for(let i=0; i<colordropdownCount; i++){
    

}

    await page.waitForTimeout(3000)
})