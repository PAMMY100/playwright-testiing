import {test, expect} from '@playwright/test';

const data = JSON.parse(JSON.stringify(require("../testlogin.json")))

test.describe("Data Driven Test", () => {
    for (const d of data) {
        test.describe(`Login with user ${d.id}`, () => {

            test("login to application", async ({page}) => {
                await page.goto("https://freelance-learn-automation.vercel.app/login")

                await page.locator("//input[@id='email1']").fill(d.username)

                await page.locator("//input[@id='password1']").fill(d.password)

                await page.waitForTimeout(3000);
            })
        })
    }
})




