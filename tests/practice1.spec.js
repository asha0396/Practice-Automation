import {test,expect} from '@playwright/test';
test ('data' , async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');


await page.getByPlaceholder("Enter Name").fill("Asha")

await page.getByPlaceholder("Enter EMail").fill("asha@gmail.com")

await page.getByPlaceholder("Enter Phone").fill("1234563576");

await page.getByLabel('Address:').fill('3/614')


// await page.getByText('Female').check();
// await page.locator('#female').check();

// await page.locator('#male').check();


// const checkbox=page.locator('#monday');
// await checkbox.check();

// const TuesdayCheckbox=page.getByText('Tuesday')
// await TuesdayCheckbox.check();

// const WednesdayCheckbox=page.getByText('Wednesday')
// await WednesdayCheckbox.click();

// const ThursdayCheckbox=page.getByText('Thursday')
// await ThursdayCheckbox.click();

// const checkbox1=page.locator('#friday')
// await checkbox1.check();

// const SundayCheckbox=page.getByText('Sunday')
// await SundayCheckbox.click();

// const SaturdayCheckbox=page.getByText('Saturday')
// await SaturdayCheckbox.click();



// const checkbox = page.locator("input[type ='checkbox']");
// const count = await checkbox.count();
// console.log(count);
// for(let i=0; i < 7; i++){
//     await checkbox.nth(i).check();
// }


const checkbox = await page.locator('.form-check-input[type="checkbox"]');
const count = await checkbox.count();
console.log(count);
for(let i=0; i < count; i++){ 
    await checkbox.nth(i).check();
}
 




//     const dropdown=page.locator('#country');

//     await dropdown.selectOption({index:9});// index
//     await dropdown.selectOption({label:'Canada'})//visible text
//     await dropdown.selectOption({value:'australia'});// value

//     expect(dropdown).toHaveValue('australia');

//    console.log( await dropdown.inputValue());

//    const dropdownOptions=page.locator('#country option');
//   const OptionCount=await dropdownOptions.count();
//  console.log(OptionCount);

//  for (let i=0; i<OptionCount; i++){
//     console.log(await dropdownOptions.nth(i).getAttribute('value'));
//  }

// console.log(await dropdownOptions.allTextContents());



// const dropdownValue=page.locator('#country');
// const dropdown=page.locator('#country option');
// const dropdownCount=await dropdown.count();
// console.log(dropdownCount);

// const expectedCountry='canada';
// for(let i=0; i<dropdownCount; i++){
//  const value = await dropdown.nth(i).getAttribute('value')
//  console.log(value)
//   if(value === expectedCountry){
//     console.log(await dropdownValue.selectOption({index:i}));
  
//   }
// }
//     await page.waitForTimeout(5000)
} );





