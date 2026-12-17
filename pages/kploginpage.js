
export class kploginpage {

    constructor(page) {
        this.page = page;
        this.typeofmember = this.page.locator('#listowner');
        this.name = this.page.locator('#utitle');
        this.email = this.page.locator('#umail');
        this.password = this.page.locator('#memberpass');
        this.confirmpassword = this.page.locator('#repass');
        this.mobile = this.page.locator('#umobile');
        this.createaccbtn = this.page.locator('#sub_regbutton');
    }

    async createaccount() {
        await this.typeofmember.selectOption({ label: 'Builder' });
        await this.name.fill('Gopika');
        await this.email.fill('gopikamenon86356@gmail.com');
        await this.password.fill('gopi123');
        await this.confirmpassword.fill('gopi123');
        await this.mobile.fill('8876543456');
        await this.createaccbtn.click();
    }
}
