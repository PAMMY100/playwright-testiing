import {test, expect} from '@playwright/test';

test("Multiple Pages", async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();


    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newPage] = await Promise.all(
            [
                context.waitForEvent("page"),
                page.locator("(//a[contains(@href, 'facebook')])[1]").click()
            ]
        )

        await newPage.waitForTimeout(5000)

        await newPage.locator("(//input[@name='email'])").fill("princesamuel636@gmail.com")

        await newPage.waitForTimeout(3000)
    
})