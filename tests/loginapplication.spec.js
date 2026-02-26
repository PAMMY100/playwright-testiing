import {test, expect} from '@playwright/test';
import LoginPage from '../pages/loginpage';
import Homepage from '../pages/homepage';

test("login to application", async ({page}) => {

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const login = new LoginPage(page);

    await login.loginToApp(); 

    const home = new Homepage(page)

    await home.logoutFromApp()

    await login.verifyUserIsLoggedOut()
 
})