import {test, expect} from '@playwright/test';
test('practice' , async ({page}) =>{


    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

 await page.locator('[value="radio1"]').click();
 await page.locator('[value="radio2"]').click();
 await page.locator('[value="radio3"]').click();






 await page.getByPlaceholder("Type to Select Countries").fill("India");

 const dropdown = page.locator('#dropdown-class-example');

await dropdown.selectOption('option1');

await dropdown.selectOption('option2');

await dropdown.selectOption('option3');


// const value = await dropdown.inputValue();
// console.log("Final Selected Value:", value);



await page.waitForTimeout(5000);

});