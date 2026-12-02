import{test,expect} from '@playwright/test'
test ("title" , async ({page})=>{

    
    await page.goto("https://automationexercise.com/login")

    await page.getByRole("link", {name:" Signup / Login"}).click();

    await page.getByPlaceholder("Name").fill("Asha");
    await page.locator('input[data-qa = "signup-email"]').fill("asha03@gmail.com")
    await page.getByRole("button" , {name:"Signup"}).click();


    await page.getByText("Mrs").check()
    // await page.locator("#password").fill("12345")
    await page.locator('input[data-qa="password"]').fill("asha12")



    await page.locator("#days").selectOption("3")
    await page.locator('#months').selectOption('9')
    await page.locator('#years').selectOption('1996')
    await page.locator('label[for="newsletter"]').check();
    await page.locator('label[for="optin"]').check()




    await page.locator("#first_name").fill("Shaik")
    await page.locator('#last_name').fill("Asha")
    await page.locator('#company').fill("ABC")
    await page.waitForTimeout(5000)
    
})