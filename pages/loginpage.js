import { expect } from "@playwright/test";

class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = "#email1"
        this.password = "//input[@type='password']"
        this.button = "//button[@type='submit']"
        this.pageTitle = "//h2[text()='Sign In']"
    }

    async loginToApp() {
        await this.page.fill(this.username, "admin@email.com")
        await this.page.fill(this.password, "admin@123")
        await this.page.click(this.button)
    }

    async verifyUserIsLoggedOut() {
        await expect(this.page.locator(this.pageTitle)).toBeVisible()
    }
}

module.exports=LoginPage;