class Homepage {
    constructor(page) {
        this.page = page;
        this.menu = "//img[@alt='menu']"
        this.logout= "//button[text()='Sign out']"
    }

    async logoutFromApp() {
        await this.page.click(this.menu)
        await this.page.click(this.logout)
    }
}

module.exports=Homepage;