import {Global} from './Global';

export class General extends Global
{
    async openApplication()
    {
        await this.page.goto(this.url)
    }
    async Login()
    {
        await this.page.locator(this.textbox_loginname).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();
    }
    
    async addEmp()
    {
        const frame=this.page.frameLocator(this.frame_empInfo);
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_firstname).fill(this.emp_firstname);
        await frame.locator(this.textbox_lastname).fill(this.emp_lastname);
        await frame.locator(this.button_save).click();
    }

    async Logout()
    {
        await this.page.locator(this.button_logout).click();
    }
        async waitstmt()
    {
        await this.page.waitForTimeout(3000);
    }


}