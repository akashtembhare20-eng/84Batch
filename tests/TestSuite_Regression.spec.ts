import {test} from '@playwright/test';
import {General} from '../lib/General';

test.describe('Regression Suite',async()=>{

    test('@Regression_TC_002-Add_Emp',async({page})=>{
    
    const obj=new General(page);
    await obj.openApplication();
    await obj.Login();
    await obj.waitstmt();
    await obj.addEmp();
    await obj.waitstmt();
    await obj.Logout();
    
})

})