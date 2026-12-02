import{test,expect}from'@playwright/test';
test('dropedown',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
  
    const dropdown=page.locator('#country');

    await dropdown.selectOption({index:9});// index
    await dropdown.selectOption({label:'Canada'})//visible text
    await dropdown.selectOption({value:'australia'});// value

    expect(dropdown).toHaveValue('australia');

   console.log(await dropdown.inputValue());

   const dropdownOptions=page.locator('#country option');
   const OptionCount=await dropdownOptions.count();
   console.log(OptionCount);

 for (let i=0; i<OptionCount; i++){
    console.log(await dropdownOptions.nth(i).getAttribute('value'));
 }
console.log(await dropdownOptions.allTextContents());

    await page.waitForTimeout(5000);
});